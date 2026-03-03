import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useFiltersStore } from "@/store/filtersStore";
import { useListingsStore } from "@/store/listingsStore";
import { useReportsStore } from "@/store/reportsStore";
import { useAuthStore } from "@/store/authStore";
import Navbar from "@/components/layout/Navbar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { ListingCard } from "@/components/marketplace/ListingCard";
import { PetCard } from "@/components/marketplace/PetCard";
import { ReportModal } from "@/components/report/ReportModal";
import { motion } from "framer-motion";

const rotatingWords = ["Cattle", "Buffaloes", "Goats", "Poultry", "Pets"];

const livestockSubTabs = [
  { key: "all", label: "All Livestock", emoji: "" },
  { key: "cow", label: "Cow", emoji: "🐄" },
  { key: "buffalo", label: "Buffalo", emoji: "🦬" },
  { key: "goat", label: "Goat", emoji: "🐐" },
  { key: "calf", label: "Calf", emoji: "🐮" },
];

const petSubTabs = [
  { key: "all", label: "All Pets", emoji: "" },
  { key: "dog", label: "Dogs", emoji: "🐕" },
  { key: "cat", label: "Cats", emoji: "🐈" },
  { key: "bird", label: "Birds", emoji: "🦜" },
];

const MarketplacePage = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const { activeTab, activeSubTab, searchQuery, setFilter, sortBy } = useFiltersStore();
  const { livestockListings, petListings, removedListingIds, wishlist, toggleWishlist } = useListingsStore();
  const reportedIds = useReportsStore((s) => s.reportedListingIds);
  const section = useAuthStore((s) => s.section);
  const [reportingListing, setReportingListing] = useState<{ id: string; title: string; type: "livestock" | "pets"; seller: string } | null>(null);

  // Set initial tab based on section
  useEffect(() => {
    if (section === "pets") setFilter("activeTab", "pets");
  }, [section, setFilter]);

  useEffect(() => {
    const interval = setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 3500);
    return () => clearInterval(interval);
  }, []);

  const visibleLivestock = livestockListings
    .filter((l) => !removedListingIds.includes(l.id))
    .filter((l) => activeSubTab === "all" || l.animalType === activeSubTab)
    .filter((l) => !searchQuery ||
      l.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.animalType.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const visiblePets = petListings
    .filter((p) => !removedListingIds.includes(p.id))
    .filter((p) => activeSubTab === "all" || p.petType === activeSubTab)
    .filter((p) => !searchQuery ||
      p.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.petType.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const sortedLivestock = [...visibleLivestock].sort((a, b) => {
    if (sortBy === "price_asc") return a.price - b.price;
    if (sortBy === "price_desc") return b.price - a.price;
    if (sortBy === "newest") return a.addedDaysAgo - b.addedDaysAgo;
    return (b.promoted ? 1 : 0) - (a.promoted ? 1 : 0);
  });

  const sortedPets = [...visiblePets].sort((a, b) => {
    if (sortBy === "price_asc") return a.price - b.price;
    if (sortBy === "price_desc") return b.price - a.price;
    return a.addedDaysAgo - b.addedDaysAgo;
  });

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-r from-green-dark to-green-mid py-12 px-4">
        <div className="max-w-7xl mx-auto flex items-center">
          <div className="flex-1">
            <span className="inline-block px-3 py-1 rounded-full bg-yellow/15 text-yellow text-xs font-nunito font-bold mb-4">
              🌟 South India's #1 Verified Livestock Platform
            </span>
            <h1 className="font-poppins font-black text-4xl text-primary-foreground mb-3 leading-tight">
              Buy & Sell{" "}
              <motion.span
                key={wordIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="text-yellow inline-block"
              >
                {rotatingWords[wordIndex]}
              </motion.span>
              <br />With Full Trust
            </h1>
            <p className="text-primary-foreground/70 font-nunito text-sm mb-6 max-w-lg">
              Every listing is ML-verified with live camera proof. No fake animals. No wasted trips.
            </p>
            {/* Search */}
            <div className="flex bg-primary-foreground rounded-2xl overflow-hidden max-w-lg shadow-lg">
              <input
                type="text"
                placeholder="Search cow, buffalo, goat by breed or district..."
                value={searchQuery}
                onChange={(e) => setFilter("searchQuery", e.target.value)}
                className="flex-1 px-4 py-3 text-sm font-nunito text-text-1 placeholder:text-text-3 focus:outline-none"
              />
              <button className="bg-green-brand text-primary-foreground px-5 flex items-center gap-1.5 font-poppins font-bold text-sm">
                <Search className="w-4 h-4" /> Search
              </button>
            </div>
            <div className="flex gap-6 mt-6 text-xs text-primary-foreground/60 font-nunito">
              <span><strong className="text-primary-foreground">12,800+</strong> Registered Users</span>
              <span><strong className="text-primary-foreground">4,291</strong> Livestock Listings</span>
              <span className="text-yellow font-bold">NEW Pet Listings</span>
            </div>
          </div>
          <div className="w-48 h-48 flex items-center justify-center">
            <motion.div
              className="text-8xl"
              key={wordIndex}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring" }}
            >
              {["🐄", "🦬", "🐐", "🐓", "🐕"][wordIndex]}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category tabs */}
      <div className="sticky top-14 z-30 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 py-2">
            {[
              { key: "livestock", label: "🐾 Livestock", count: "4,291" },
              { key: "pets", label: "🐾 Pets", count: "NEW" },
              { key: "all", label: "🔍 All Animals", count: "" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => { setFilter("activeTab", tab.key); setFilter("activeSubTab", "all"); }}
                className={`px-4 py-2 rounded-xl text-sm font-nunito font-bold transition-colors ${activeTab === tab.key
                  ? "bg-green-brand text-primary-foreground"
                  : "text-text-2 hover:bg-muted"
                  }`}
              >
                {tab.label} {tab.count && <span className="ml-1 text-xs opacity-70">[{tab.count}]</span>}
              </button>
            ))}

            <div className="ml-auto flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setFilter("sortBy", e.target.value)}
                className="text-xs font-nunito border border-border rounded-lg px-3 py-1.5 bg-card text-text-2"
              >
                <option value="recommended">↕ Recommended</option>
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Sub tabs */}
          <div className="flex items-center gap-1 pb-2">
            {(activeTab === "livestock" || activeTab === "all" ? livestockSubTabs : petSubTabs).map((sub) => (
              <button
                key={sub.key}
                onClick={() => setFilter("activeSubTab", sub.key)}
                className={`px-3 py-1 rounded-lg text-xs font-nunito font-semibold transition-colors ${activeSubTab === sub.key
                  ? activeTab === "pets" ? "bg-purple text-primary-foreground" : "bg-green-light text-green-brand"
                  : "text-text-3 hover:bg-muted"
                  }`}
              >
                {sub.emoji} {sub.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <p className="text-xs text-text-3 font-nunito mb-4">
          Showing {activeTab === "pets" ? sortedPets.length : activeTab === "all" ? sortedLivestock.length + sortedPets.length : sortedLivestock.length} listings
        </p>

        {(activeTab === "livestock" || activeTab === "all") && sortedLivestock.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedLivestock.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                isWishlisted={wishlist.includes(listing.id)}
                isReported={reportedIds.includes(listing.id)}
                onToggleWishlist={() => toggleWishlist(listing.id)}
                onReport={() => setReportingListing({ id: listing.id, title: listing.description.split("—")[0], type: "livestock", seller: listing.sellerName })}
              />
            ))}
          </div>
        )}

        {(activeTab === "pets" || activeTab === "all") && sortedPets.length > 0 && (
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ${activeTab === "all" ? "mt-8" : ""}`}>
            {activeTab === "all" && <h3 className="col-span-full font-poppins font-bold text-lg text-purple mb-2">🐾 Pets</h3>}
            {sortedPets.map((listing) => (
              <PetCard
                key={listing.id}
                listing={listing}
                isWishlisted={wishlist.includes(listing.id)}
                isReported={reportedIds.includes(listing.id)}
                onToggleWishlist={() => toggleWishlist(listing.id)}
                onReport={() => setReportingListing({ id: listing.id, title: `${listing.breed} — ${listing.listingType}`, type: "pets", seller: listing.sellerName })}
              />
            ))}
          </div>
        )}

        {sortedLivestock.length === 0 && sortedPets.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <Search className="w-16 h-16 text-text-3 mb-4 opacity-50" />
            <p className="font-poppins font-bold text-xl text-text-1 mb-2">No listings found for '{searchQuery}'</p>
            <p className="text-text-3 font-nunito text-sm mb-6">Try adjusting your filters or search terms</p>
            <button
              onClick={() => setFilter("searchQuery", "")}
              className="border border-border text-text-2 font-poppins font-bold text-sm rounded-xl px-6 py-3 hover:bg-muted transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      {/* Report Modal */}
      {reportingListing && (
        <ReportModal
          listingId={reportingListing.id}
          listingTitle={reportingListing.title}
          listingType={reportingListing.type}
          sellerName={reportingListing.seller}
          onClose={() => setReportingListing(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default MarketplacePage;
