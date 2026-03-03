import { useState } from "react";
import { X } from "lucide-react";

const TopBar = () => {
  const [dismissed, setDismissed] = useState(() => localStorage.getItem("topbar-dismissed") === "true");

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("topbar-dismissed", "true");
  };

  return (
    <div className="bg-green-dark text-primary-foreground py-2 px-4 text-center text-xs font-nunito relative">
      <span>🎉 New Feature: Pets listing now live — Dogs, Cats, Birds | List your pet for just </span>
      <span className="font-bold text-yellow">₹50</span>
      <button onClick={handleDismiss} className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-foreground/60 hover:text-primary-foreground">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default TopBar;
