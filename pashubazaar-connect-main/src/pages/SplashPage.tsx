import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";
import { RoleSelector } from "@/components/splash/RoleSelector";
import { LanguageGrid } from "@/components/splash/LanguageGrid";
import { SignInButtons } from "@/components/splash/SignInButtons";
import { SplashRightPanel } from "@/components/splash/SplashRightPanel";
import { SplashLogo } from "@/components/splash/SplashLogo";
import { AdminLoginModal } from "@/components/splash/AdminLoginModal";

export type RoleChoice = {
  role: "buyer" | "seller";
  section: "livestock" | "pets";
  label: string;
} | null;

const SplashPage = () => {
  const [selectedRole, setSelectedRole] = useState<RoleChoice>(null);
  const [showError, setShowError] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleSignIn = (name: string) => {
    if (!selectedRole) {
      setShowError(true);
      setTimeout(() => setShowError(false), 600);
      return;
    }
    const initials = name.split(" ").map((n) => n[0]).join("").toUpperCase();
    login(selectedRole.role, { name, initials, location: "Tirupur" }, selectedRole.section);
    toast.success(`Welcome, ${name}! 🎉`);
    const dest = selectedRole.section === "pets" ? "/marketplace/pets" : "/marketplace";
    navigate(dest);
  };

  return (
    <div className="flex min-h-screen w-full">
      {/* Left Panel */}
      <div className="w-[55%] min-h-screen bg-gradient-to-b from-green-dark to-green-brand flex flex-col items-center px-10 py-8 overflow-y-auto relative">
        {/* Admin Button */}
        <button
          onClick={() => setShowAdminLogin(true)}
          className="absolute top-6 right-6 bg-primary-foreground text-text-1 font-poppins font-bold text-sm px-6 py-2 rounded-xl shadow-md hover:bg-gray-100 transition-colors"
        >
          admin
        </button>

        <SplashLogo />

        <motion.div
          className={`w-full max-w-lg mt-6 ${showError ? "animate-shake" : ""}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xs font-poppins font-bold tracking-[0.2em] text-primary-foreground/50 mb-4 uppercase">I am a...</p>
          {showError && (
            <p className="text-yellow text-sm mb-2 font-nunito font-bold">⚠ Please select your role first</p>
          )}
          <RoleSelector selected={selectedRole} onSelect={(r) => { setSelectedRole(r); setShowError(false); }} />
        </motion.div>

        <motion.div
          className="w-full max-w-lg mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <LanguageGrid />
        </motion.div>

        <motion.div
          className="w-full max-w-lg mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <SignInButtons onSignIn={handleSignIn} />
        </motion.div>

        <p className="text-primary-foreground/40 text-[11px] mt-6 text-center font-nunito">
          By continuing you agree to our Terms of Service & Privacy Policy
        </p>
      </div>

      {showAdminLogin && <AdminLoginModal onClose={() => setShowAdminLogin(false)} />}

      {/* Right Panel */}
      <div className="w-[45%] min-h-screen bg-[#0d2818] flex flex-col items-center justify-center px-10 py-8 overflow-hidden">
        <SplashRightPanel />
      </div>
    </div>
  );
};

export default SplashPage;
