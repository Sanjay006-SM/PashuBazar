import type { RoleChoice } from "@/pages/SplashPage";
import { Check } from "lucide-react";

const roles: (RoleChoice & { emoji: string; subtitle: string })[] = [
  { role: "buyer", section: "livestock", label: "Animal Buyer", emoji: "🐄", subtitle: "Browse & buy livestock" },
  { role: "seller", section: "livestock", label: "Animal Seller", emoji: "🐐", subtitle: "Post & sell livestock" },
  { role: "buyer", section: "pets", label: "Pets Buyer", emoji: "🐓", subtitle: "Browse & adopt dogs, cats, birds" },
  { role: "seller", section: "pets", label: "Pets Seller", emoji: "🐂", subtitle: "List your pets for sale/adoption" },
];

interface Props {
  selected: RoleChoice;
  onSelect: (r: RoleChoice) => void;
}

export const RoleSelector = ({ selected, onSelect }: Props) => {
  const isSelected = (r: typeof roles[0]) =>
    selected?.role === r.role && selected?.section === r.section;

  return (
    <div className="grid grid-cols-2 gap-3">
      {roles.map((r) => {
        const active = isSelected(r);
        return (
          <button
            key={r.label}
            onClick={() => onSelect({ role: r.role, section: r.section, label: r.label })}
            className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${
              active
                ? "border-yellow bg-yellow/12"
                : "border-primary-foreground/15 bg-primary-foreground/8 hover:bg-primary-foreground/14 hover:border-primary-foreground/35"
            }`}
          >
            {active && (
              <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-yellow flex items-center justify-center">
                <Check className="w-3 h-3 text-green-dark" />
              </div>
            )}
            <span className="text-[32px] block mb-1">{r.emoji}</span>
            <span className="font-poppins font-extrabold text-sm text-primary-foreground block">{r.label}</span>
            <span className="font-nunito text-[11px] text-primary-foreground/60">{r.subtitle}</span>
          </button>
        );
      })}
    </div>
  );
};
