import { useState } from "react";
import { Check } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";

const languages = [
  { label: "English", native: "English", default: true },
  { label: "Telugu", native: "తెలుగు" },
  { label: "Kannada", native: "ಕನ್ನಡ" },
  { label: "Hindi", native: "हिन्दी" },
  { label: "Malayalam", native: "മലയാളം" },
  { label: "Tamil", native: "தமிழ்" },
];

export const LanguageGrid = () => {
  const [selected, setSelected] = useState("English");
  const setLanguage = useAuthStore((s) => s.setLanguage);

  const handleSelect = (lang: string) => {
    setSelected(lang);
    setLanguage(lang);
    toast.success(`Language changed to ${lang}`);
  };

  return (
    <div>
      <p className="text-xs font-poppins font-bold tracking-[0.2em] text-primary-foreground/50 mb-3 uppercase">Select your language</p>
      <div className="grid grid-cols-3 gap-2">
        {languages.map((lang) => {
          const active = selected === lang.label;
          return (
            <button
              key={lang.label}
              onClick={() => handleSelect(lang.label)}
              className={`relative px-3 py-2.5 rounded-xl border text-left transition-all ${
                active
                  ? "border-yellow bg-yellow/12"
                  : "border-primary-foreground/10 bg-primary-foreground/6 hover:bg-primary-foreground/12"
              }`}
            >
              {active && (
                <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-yellow flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-green-dark" />
                </div>
              )}
              <span className="block text-xs font-poppins font-bold text-primary-foreground">{lang.native}</span>
              <span className="block text-[10px] font-nunito text-primary-foreground/50">{lang.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
