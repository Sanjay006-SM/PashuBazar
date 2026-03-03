import { motion } from "framer-motion";

export const SplashLogo = () => (
  <motion.div
    className="flex flex-col items-center"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
  >
    {/* Shield Logo */}
    <div className="relative w-20 h-20 mb-4">
      <svg viewBox="0 0 80 90" className="w-full h-full">
        {/* Shield shape */}
        <path d="M40 5 L72 20 L72 55 Q72 75 40 88 Q8 75 8 55 L8 20 Z" fill="#0f5228" stroke="#2ea555" strokeWidth="1.5"/>
        {/* Star at top */}
        <polygon points="40,2 42,8 48,8 43,12 45,18 40,14 35,18 37,12 32,8 38,8" fill="#f5c842"/>
        {/* P letter */}
        <text x="40" y="58" textAnchor="middle" fill="white" fontFamily="Poppins, sans-serif" fontWeight="900" fontSize="36">P</text>
        {/* Wheat grains */}
        <ellipse cx="24" cy="74" rx="4" ry="2.5" fill="#f5c842" opacity="0.9"/>
        <ellipse cx="33" cy="77" rx="4" ry="2.5" fill="#f5c842" opacity="0.9"/>
        <ellipse cx="40" cy="79" rx="4" ry="2.5" fill="#f5c842" opacity="0.9"/>
        <ellipse cx="47" cy="77" rx="4" ry="2.5" fill="#f5c842" opacity="0.9"/>
        <ellipse cx="56" cy="74" rx="4" ry="2.5" fill="#f5c842" opacity="0.9"/>
      </svg>
    </div>
    <div className="flex items-baseline gap-0">
      <span className="font-poppins font-black text-[38px] text-primary-foreground leading-none">Pashu</span>
      <span className="font-poppins font-black text-[38px] text-yellow leading-none">Bazaar</span>
    </div>
    <p className="text-primary-foreground/70 text-sm font-nunito mt-1">South India's trusted livestock marketplace</p>
    <div className="mt-3 px-4 py-1.5 rounded-full border border-yellow/35 bg-yellow/15">
      <span className="text-yellow text-xs font-nunito font-bold">★ 100% Verified Listings</span>
    </div>
  </motion.div>
);
