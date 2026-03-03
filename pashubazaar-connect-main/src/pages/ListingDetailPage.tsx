import { useParams, Link } from "react-router-dom";
import { useListingsStore } from "@/store/listingsStore";
import { useAuthStore } from "@/store/authStore";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Check, MapPin, Phone, MessageCircle, Share2, AlertTriangle } from "lucide-react";

const animalEmoji: Record<string, string> = { cow: "🐄", buffalo: "🦬", goat: "🐐", sheep: "🐑", poultry: "🐓", bull: "🐂", dog: "🐕", cat: "🐈", bird: "🦜" };
const animalBg: Record<string, string> = { cow: "bg-yellow/20", buffalo: "bg-blue-100", goat: "bg-green-light", dog: "bg-yellow/20", cat: "bg-purple-light", bird: "bg-green-light" };

const ListingDetailPage = () => {
  const { id } = useParams();
  const { livestockListings, petListings } = useListingsStore();
  const role = useAuthStore((s) => s.role);

  const livestock = livestockListings.find((l) => l.id === id);
  const pet = petListings.find((p) => p.id === id);
  const listing = livestock || pet;

  if (!listing) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <p className="font-poppins font-bold text-xl text-text-2">Listing not found</p>
        </div>
      </div>
    );
  }

  const isLivestock = listing.type === "livestock";
  const emoji = isLivestock ? animalEmoji[(listing as any).animalType] : animalEmoji[(listing as any).petType];
  const bgClass = isLivestock ? animalBg[(listing as any).animalType] || "bg-muted" : animalBg[(listing as any).petType] || "bg-muted";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-text-3 font-nunito mb-4">
          <Link to="/marketplace" className="hover:text-green-brand">Home</Link>
          <span>›</span>
          <Link to="/marketplace" className="hover:text-green-brand">Marketplace</Link>
          <span>›</span>
          <span className="text-text-1">{isLivestock ? (listing as any).breed : (listing as any).breed}</span>
        </div>

        <div className="flex gap-8">
          {/* Left */}
          <div className="flex-1">
            <div className={`${bgClass} rounded-2xl h-72 flex items-center justify-center mb-4`}>
              <span className="text-[100px]">{emoji}</span>
            </div>
            <div className="flex gap-2 mb-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`${bgClass} rounded-xl w-20 h-20 flex items-center justify-center`}>
                  <span className="text-3xl">{emoji}</span>
                </div>
              ))}
              <div className="bg-muted rounded-xl w-20 h-20 flex items-center justify-center text-xs text-text-3 font-nunito font-bold">+4 more</div>
            </div>

            <div className="card-warm p-5 mb-4">
              <h3 className="font-poppins font-bold text-sm mb-2">📝 Seller's Description</h3>
              <p className="text-sm text-text-2 font-nunito">{listing.description}</p>
            </div>

            {isLivestock && (
              <div className="card-warm p-5">
                <h3 className="font-poppins font-bold text-sm mb-3">📊 Animal Specifications</h3>
                <div className="grid grid-cols-2 gap-3 text-xs font-nunito">
                  {[
                    ["Breed", (listing as any).breed],
                    ["Age", `${listing.age.years}y ${listing.age.months}m`],
                    ["Gender", listing.gender],
                    ["Colour", (listing as any).colour],
                    ["Weight", `${(listing as any).weightKg} kg`],
                    ["Milk Yield", (listing as any).milkYieldLiters ? `${(listing as any).milkYieldLiters} L/day` : "N/A"],
                    ["Lactation", (listing as any).lactationNumber || "N/A"],
                    ["Pregnancy", (listing as any).pregnancyStatus],
                    ["Vaccination", (listing as any).vaccinationStatus],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between bg-muted/50 rounded-lg px-3 py-2">
                      <span className="text-text-3">{label}</span>
                      <span className="font-bold text-text-1">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right sticky */}
          <div className="w-[380px]">
            <div className="sticky top-20 space-y-4">
              <div className="card-warm p-5">
                {(listing as any).mlVerified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-light text-green-brand text-xs font-nunito font-bold mb-2">
                    <Check className="w-3 h-3" /> ML Verified
                  </span>
                )}
                {(listing as any).promoted && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-light text-orange text-xs font-nunito font-bold mb-2 ml-2">
                    ⚡ Promoted
                  </span>
                )}
                <h1 className="font-poppins font-black text-xl text-text-1 mt-2">{isLivestock ? (listing as any).breed : (listing as any).breed} {(listing as any).name ? `— ${(listing as any).name}` : ""}</h1>
                <p className="font-poppins font-black text-2xl text-green-brand mt-1">
                  {listing.price === 0 ? "FREE" : `₹${listing.price.toLocaleString("en-IN")}`}
                </p>
                <div className="flex items-center gap-2 text-xs text-text-3 font-nunito mt-2">
                  <MapPin className="w-3 h-3" />
                  {listing.district}, {listing.state}
                  <span>·</span>
                  <span>ID: {listing.id}</span>
                  <span>·</span>
                  <span>Added {listing.addedDaysAgo}d ago</span>
                </div>

                <div className="flex gap-2 mt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-green-brand text-primary-foreground font-poppins font-bold text-sm py-3 rounded-xl hover:opacity-90">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 border-2 border-green-brand text-green-brand font-poppins font-bold text-sm py-3 rounded-xl hover:bg-green-brand hover:text-primary-foreground transition-colors">
                    <Phone className="w-4 h-4" /> Call
                  </button>
                </div>
              </div>

              <div className="card-warm p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-brand flex items-center justify-center text-primary-foreground font-poppins font-bold text-sm">
                    {listing.sellerName[0]}
                  </div>
                  <div>
                    <p className="font-poppins font-bold text-sm text-text-1">{listing.sellerName}</p>
                    <p className="text-xs text-text-3 font-nunito">{listing.district}</p>
                  </div>
                  {listing.sellerVerified && (
                    <span className="ml-auto text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-green-light text-green-brand">✓ Verified</span>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 text-xs font-nunito font-bold text-text-3 flex items-center justify-center gap-1 py-2 border border-border rounded-xl hover:bg-muted">
                  <Share2 className="w-3 h-3" /> Copy Link
                </button>
                <button className="flex-1 text-xs font-nunito font-bold text-red flex items-center justify-center gap-1 py-2 border border-red/30 rounded-xl hover:bg-red-light">
                  <AlertTriangle className="w-3 h-3" /> Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ListingDetailPage;
