import React, { useEffect, useState } from "react";
import AuthContext from "./AuthContext.js";
import supabase from "../supabaseClient.ts";
import { toast } from "react-toastify";
import type { Session } from "@supabase/supabase-js";
import type { AppUser } from "../types/AppUser.ts";

// The AuthProvider component handles all authentication logic.
// It exposes the user object, login/logout functions, and loading state to its children.
const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);

  // True if a user object exists (includes guests, not just logged-in users).
  const isLogin = !!user;

  useEffect(() => {
    let initialized = false;

    // Processes a Supabase session to set the user state and sync their profile.
    const handleSession = async (session: Session | null) => {
      if (initialized) return;
      initialized = true;

      const supaUser = session?.user || null;

      if (supaUser) {
        // If a user session exists, we 'upsert' their profile.
        // This creates a profile if it doesn't exist or updates it if it does.
        const { data, error } = await supabase
          .from("users")
          .upsert({
            id: supaUser.id,
            phone_number: supaUser.user_metadata.phone_number || "", // Ensure phone number is captured
            full_name: supaUser.user_metadata.full_name || null,
            profile_image_url: supaUser.user_metadata.avatar_url || null,
            preferred_language: "en", // Default language set to 'en', could be dynamic
            pincode: null, // Could be updated by the user later
            latitude: null, // Same as above
            longitude: null, // Same as above
          })
          .select(); // .select() returns the created/updated profile data.

        if (!error && data) {
          const profile = {
            ...data[0],
            // Ensuring that these fields exist even if the database was empty initially.
            pincode: data[0].pincode || "",
            latitude: data[0].latitude || null,
            longitude: data[0].longitude || null,
          };

          // Store the user profile in localStorage for quick access elsewhere in the app.
          localStorage.setItem("user_profile", JSON.stringify(profile));

          setUser({
            ...supaUser,
            ...profile, // Merging Supabase user metadata and the additional profile info
          });
        }
      } else {
        // If there's no session, clear the user state and local storage.
        setUser(null);
        localStorage.removeItem("user_profile");
      }

      setLoading(false);
    };

    // This function attempts to get the initial session, retrying a few times.
    const initSession = async () => {
      for (let i = 0; i < 5; i++) {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session) {
          await handleSession(session);
          return;
        }
        await new Promise((r) => setTimeout(r, 500)); // Wait before retrying.
      }
      setLoading(false);
    };

    initSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        initialized = false;
        handleSession(session);
      },
    );

    return () => listener?.subscription.unsubscribe();
  }, []);

  // Initiates the Google OAuth login flow provided by Supabase.
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) {
      toast.error(`Login failed: ${error.message}`);
    }
  };

  // Signs the user out and reloads the page to ensure a clean state.
  const logout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  // The context provider makes all auth-related state and functions available to child components.
  return (
    <AuthContext.Provider
      value={{
        user,
        handleLogin,
        logout,
        isLogin,
        loading,
        showLogin,
        setShowLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
