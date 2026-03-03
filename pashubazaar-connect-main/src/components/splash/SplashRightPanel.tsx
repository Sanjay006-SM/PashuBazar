import { motion } from "framer-motion";

const animalCards = [
  { emoji: "🐄", name: "HF Cow", stat: "18L/day", price: "₹65K", bg: "bg-yellow/20" },
  { emoji: "🦬", name: "Murrah Buffalo", stat: "35L/day", price: "₹1.2L", bg: "bg-blue-500/20" },
  { emoji: "🐐", name: "Boer Goat", stat: "38kg", price: "₹18K", bg: "bg-green-mid/20" },
  { emoji: "🐓", name: "Kadaknath", stat: "Batch 50", price: "₹8K", bg: "bg-orange/20" },
];

const statBadges = [
  { text: "12,800+ Registered Farmers", variant: "bg-primary-foreground/10 text-primary-foreground" },
  { text: "87% ML Verified", variant: "bg-green-mid/30 text-green-light" },
  { text: "4,291 Active Listings", variant: "bg-yellow/20 text-yellow" },
];

export const SplashRightPanel = () => (
  <div className="flex flex-col items-center gap-8 w-full max-w-md">
    {/* Stats badges */}
    <div className="flex flex-wrap gap-3 justify-center">
      {statBadges.map((badge, i) => (
        <motion.div
          key={badge.text}
          className={`px-4 py-2 rounded-full text-xs font-nunito font-bold ${badge.variant} animate-float`}
          style={{ animationDelay: `${i * 0.5}s` }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.15 }}
        >
          {badge.text}
        </motion.div>
      ))}
    </div>

    {/* Animal cards grid */}
    <div className="grid grid-cols-2 gap-4 w-full">
      {animalCards.map((card, i) => (
        <motion.div
          key={card.name}
          className={`${card.bg} rounded-2xl p-5 flex flex-col items-center gap-2 border border-primary-foreground/10`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + i * 0.1, type: "spring", stiffness: 200 }}
        >
          <span className="text-5xl">{card.emoji}</span>
          <span className="font-poppins font-bold text-sm text-primary-foreground">{card.name}</span>
          <span className="text-primary-foreground/60 text-xs font-nunito">{card.stat}</span>
          <span className="font-poppins font-bold text-yellow text-sm">{card.price}</span>
        </motion.div>
      ))}
    </div>

    {/* Trust section */}
    <div className="text-center">
      <p className="text-primary-foreground/50 text-xs font-nunito mb-2">Trusted by farmers across South India</p>
      <div className="flex gap-3 justify-center text-xs text-primary-foreground/40 font-nunito">
        <span>Telangana</span>
        <span>·</span>
        <span>Andhra Pradesh</span>
        <span>·</span>
        <span>Tamil Nadu</span>
        <span>·</span>
        <span>Karnataka</span>
        <span>·</span>
        <span>Kerala</span>
      </div>
    </div>
  </div>
);
