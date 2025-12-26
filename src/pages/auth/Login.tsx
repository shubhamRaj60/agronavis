import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sprout } from "lucide-react";
import { GoogleLogo } from "@phosphor-icons/react";
import { Button } from "../../components/ui/button";
import FieldLogo from "/field.jpeg";
import useAuth from "../../hooks/useAuth.ts";

const slides = [
  {
    text: "Empowering the people who grow our food. We blend satellite insights with on-ground knowledge to make farming more predictable and profitable.",
    footer: "Built for Rural India",
  },
  {
    text: "Where technology meets the soil — helping farmers make smarter decisions, season after season.",
    footer: "Growing with Confidence",
  },
  {
    text: "Modern farming is science-backed, data-driven, and deeply local. We help bring it all together.",
    footer: "Shaping the Future of Agriculture",
  },
];

const slideVariants = {
  enter: { x: "100%", opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: "-100%", opacity: 0 },
};

const LoginPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const { handleLogin } = useAuth();

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentSlide((i) => (i + 1) % slides.length);
    }, 5000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Left */}
      <div className="flex items-center justify-center p-8 lg:p-16">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm space-y-8"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sprout className="h-6 w-6 text-emerald-600" />
              <span className="text-2xl font-semibold text-slate-900">
                AgroNavis
              </span>
            </div>
            <h1 className="text-3xl font-semibold text-slate-900">
              Welcome back
            </h1>
            <p className="text-slate-500 text-sm">
              Sign in to continue with Google
            </p>
          </div>

          <Button
            variant="outline"
            className="w-full gap-2"
            onClick={handleLogin}
            disabled={isLoading}
          >
            <GoogleLogo size={20} />
            Continue with Google
          </Button>
        </motion.div>
      </div>

      {/* Right */}
      <div className="hidden lg:flex relative overflow-hidden bg-slate-900">
        <img
          src={FieldLogo}
          alt="Farm field"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-transparent" />

        <div className="relative z-10 flex flex-col justify-end p-16 text-white w-full">
          <div className="relative h-40 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={currentSlide}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 space-y-4"
              >
                <p className="text-xl leading-relaxed font-medium">
                  {slides[currentSlide].text}
                </p>
                <footer className="flex items-center gap-2 text-sm text-emerald-200 font-semibold">
                  <span className="w-8 h-[2px] bg-emerald-400" />
                  {slides[currentSlide].footer}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex gap-2">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === currentSlide ? "w-8 bg-white" : "w-2 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
