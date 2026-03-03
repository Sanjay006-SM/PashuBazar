import type { LivestockListing } from "@/data/types";
import { Heart, AlertTriangle, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const animalBg: Record<string, string> = {
  cow: "bg-yellow/20",
  buffalo: "bg-blue-100",
  goat: "bg-green-light",
  sheep: "bg-orange-light",
  poultry: "bg-red-light",
  bull: "bg-muted",
};

const animalEmoji: Record<string, string> = {
  cow: "🐄", buffalo: "🦬", goat: "🐐", sheep: "🐑", poultry: "🐓", bull: "🐂",
};

interface Props {
  listing: LivestockListing;
  isWishlisted: boolean;
  isReported: boolean;
  onToggleWishlist: () => void;
  onReport: () => void;
}

export const ListingCard = ({ listing, isWishlisted, isReported, onToggleWishlist, onReport }: Props) => {
  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    onToggleWishlist();
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist ♡");
  };

  return (
    <div className="card-warm overflow-hidden group hover-scale">
      {listing.promoted && (
        <div className="bg-orange text-primary-foreground text-xs font-poppins font-bold px-3 py-1 text-center">
          ⚡ PROMOTED LISTING
        </div>
      )}

      {/* Image zone */}
      <div className={`relative h-40 ${animalBg[listing.animalType] || "bg-muted"} flex items-center justify-center`}>
        <span className="text-6xl">{animalEmoji[listing.animalType] || "🐄"}</span>

        {/* Age badge */}
        <span className="absolute top-2 left-2 bg-text-1/70 text-primary-foreground text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full">
          {listing.age.years > 0 ? `${listing.age.years} Yrs` : `${listing.age.months} Mo`}
        </span>

        {/* Breed badge */}
        <span className="absolute top-2 right-2 bg-card text-text-1 text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full shadow-sm">
          {listing.breed}
        </span>

        {/* ML verified */}
        {listing.mlVerified && (
          <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-green-brand flex items-center justify-center">
            <Check className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
        )}

        {/* Wishlist */}
        <button onClick={handleWishlist} className="absolute top-2 right-14 opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red text-red" : "text-card"}`} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center gap-2 text-[10px] text-text-3 font-nunito mb-1">
          <span>ID: {listing.id}</span>
          <span>·</span>
          <span>Added {listing.addedDaysAgo}d ago</span>
        </div>
        <Link to={`/listing/${listing.id}`}>
          <h3 className="font-poppins font-bold text-sm text-text-1 mb-1 hover:text-green-brand transition-colors line-clamp-1">
            {listing.description.split(".")[0]}
          </h3>
        </Link>
        <p className="text-xs text-text-3 font-nunito mb-2">📍 {listing.district}, {listing.state}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {listing.milkYieldLiters && (
            <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-green-light text-green-brand">🥛 {listing.milkYieldLiters}L/day</span>
          )}
          {listing.lactationNumber && (
            <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-muted text-text-2">{listing.lactationNumber} Lact</span>
          )}
          {listing.pregnancyStatus === "pregnant" && (
            <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-orange-light text-orange">🤰 Pregnant</span>
          )}
          {listing.vaccinationStatus === "full" && (
            <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-green-light text-green-brand">💉 Vaccinated</span>
          )}
        </div>

        {/* Price + actions */}
        <div className="flex items-center justify-between">
          <span className="font-poppins font-black text-lg text-green-brand">
            ₹{listing.price.toLocaleString("en-IN")}
          </span>
          <Link to={`/listing/${listing.id}`} className="text-xs font-poppins font-bold text-green-brand border border-green-brand rounded-lg px-3 py-1.5 hover:bg-green-brand hover:text-primary-foreground transition-colors">
            View
          </Link>
        </div>

        {/* Report */}
        <button
          onClick={isReported ? undefined : onReport}
          disabled={isReported}
          className={`mt-2 w-full text-[10px] font-nunito font-bold py-1 rounded-lg border transition-colors ${
            isReported
              ? "border-green-brand text-green-brand bg-green-light cursor-default"
              : "border-red/30 text-red hover:bg-red-light"
          }`}
        >
          {isReported ? "✅ Reported" : "⚠️ Report"}
        </button>
      </div>
    </div>
  );
};
