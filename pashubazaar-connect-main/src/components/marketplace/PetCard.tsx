import type { PetListing } from "@/data/types";
import { Heart, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const petEmoji: Record<string, string> = { dog: "🐕", cat: "🐈", bird: "🦜" };
const petBg: Record<string, string> = { dog: "bg-yellow/20", cat: "bg-purple-light", bird: "bg-green-light" };

interface Props {
  listing: PetListing;
  isWishlisted: boolean;
  isReported: boolean;
  onToggleWishlist: () => void;
  onReport: () => void;
}

export const PetCard = ({ listing, isWishlisted, isReported, onToggleWishlist, onReport }: Props) => {
  const isAdoption = listing.listingType === "adoption";

  return (
    <div className="card-warm overflow-hidden group hover-scale">
      {isAdoption && (
        <div className="bg-purple text-primary-foreground text-xs font-poppins font-bold px-3 py-1 text-center">
          💜 FREE — FOR ADOPTION
        </div>
      )}

      <div className={`relative h-40 ${petBg[listing.petType] || "bg-muted"} flex items-center justify-center`}>
        <span className="text-6xl">{petEmoji[listing.petType]}</span>
        <span className="absolute top-2 left-2 bg-text-1/70 text-primary-foreground text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full">
          {listing.age.years > 0 ? `${listing.age.years} Yrs` : `${listing.age.months} Mo`}
        </span>
        <span className="absolute top-2 right-2 bg-card text-text-1 text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full shadow-sm">
          {listing.breed}
        </span>
        <button onClick={(e) => { e.preventDefault(); onToggleWishlist(); toast.success(isWishlisted ? "Removed" : "Added to wishlist ♡"); }} className="absolute top-2 right-24 opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className={`w-5 h-5 ${isWishlisted ? "fill-purple text-purple" : "text-card"}`} />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-2 text-[10px] text-text-3 font-nunito mb-1">
          <span>ID: {listing.id}</span><span>·</span><span>Added {listing.addedDaysAgo}d ago</span>
        </div>
        <Link to={`/listing/${listing.id}`}>
          <h3 className="font-poppins font-bold text-sm text-text-1 mb-1 hover:text-purple transition-colors">{listing.breed} {listing.name ? `— ${listing.name}` : ""}</h3>
        </Link>
        <p className="text-xs text-text-3 font-nunito mb-2">📍 {listing.district}, {listing.state}</p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-purple-light text-purple">{listing.gender === "male" ? "♂ Male" : listing.gender === "female" ? "♀ Female" : "Pair"}</span>
          {listing.vaccinated === "yes" && (
            <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-green-light text-green-brand">💉 Vaccinated</span>
          )}
          {listing.neutered && (
            <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-muted text-text-2">✂️ Neutered</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="font-poppins font-black text-lg text-purple">
            {isAdoption ? "FREE" : `₹${listing.price.toLocaleString("en-IN")}`}
          </span>
          <Link to={`/listing/${listing.id}`} className="text-xs font-poppins font-bold text-purple border border-purple rounded-lg px-3 py-1.5 hover:bg-purple hover:text-primary-foreground transition-colors">
            {isAdoption ? "Adopt" : "View"}
          </Link>
        </div>
        <button
          onClick={isReported ? undefined : onReport}
          disabled={isReported}
          className={`mt-2 w-full text-[10px] font-nunito font-bold py-1 rounded-lg border transition-colors ${
            isReported ? "border-green-brand text-green-brand bg-green-light cursor-default" : "border-red/30 text-red hover:bg-red-light"
          }`}
        >
          {isReported ? "✅ Reported" : "⚠️ Report"}
        </button>
      </div>
    </div>
  );
};
