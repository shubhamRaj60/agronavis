type User = {
  id: string; // UUID of the user (Supabase Auth ID)
  phone_number: string; // Phone number in international format (e.g., +1-800-123-4567)
  full_name: string | null; // User's full name (can be null if not provided)
  profile_image_url: string | null; // URL of the user's profile image (can be null if not provided)
  preferred_language: string; // Preferred language (e.g., 'en', 'hi', 'es')
  pincode: string | null; // User's home pincode (optional)
  latitude: number | null; // Latitude of the user's home location (optional)
  longitude: number | null; // Longitude of the user's home location (optional)
  created_at: string; // Timestamp of when the user was created (ISO 8601 format)
};

export type AppUser = User;
