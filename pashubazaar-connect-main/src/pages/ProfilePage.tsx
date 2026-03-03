import { useAuthStore } from "@/store/authStore";
import { Navigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Edit, Star } from "lucide-react";

const myListings = [
  { emoji: "🐄", title: "HF Cow — Premium Breed", price: "₹65,000", status: "Live", date: "Feb 28" },
  { emoji: "🦬", title: "Murrah Buffalo — 35L", price: "₹1,20,000", status: "Live", date: "Feb 25" },
  { emoji: "🐐", title: "Boer Goat Pair", price: "₹28,000", status: "Sold", date: "Feb 20" },
  { emoji: "🐄", title: "Sahiwal Cow — Organic", price: "₹72,000", status: "Live", date: "Feb 18" },
  { emoji: "🐮", title: "HF Heifer Calf", price: "₹22,000", status: "Pending", date: "Feb 15" },
  { emoji: "🐕", title: "Labrador Retriever", price: "₹18,000", status: "Live", date: "Feb 12" },
];

const ProfilePage = () => {
  const { isLoggedIn, role, user } = useAuthStore();

  if (!isLoggedIn) return <Navigate to="/marketplace" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile header */}
        <div className="bg-gradient-to-r from-green-dark to-green-mid rounded-2xl p-6 text-primary-foreground mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center text-2xl font-poppins font-bold">
              {user?.initials}
            </div>
            <div className="flex-1">
              <h1 className="font-poppins font-black text-xl">{user?.name}</h1>
              <p className="text-primary-foreground/70 text-sm font-nunito">📍 {user?.location}</p>
              <div className="flex gap-2 mt-1">
                <span className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-primary-foreground/15">✓ OTP Verified</span>
              </div>
            </div>
            <button className="flex items-center gap-1 border border-primary-foreground/30 text-sm font-poppins font-bold px-4 py-2 rounded-xl hover:bg-primary-foreground/10">
              <Edit className="w-3 h-3" /> Edit Profile
            </button>
          </div>
          <div className="flex gap-6 mt-4 text-sm font-nunito">
            <span><strong>8</strong> Listings</span>
            <span><strong>₹2.4L</strong> Deals</span>
            <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-yellow text-yellow" /> <strong>4.8</strong> Rating</span>
          </div>
        </div>

        {/* Listings */}
        {role === "seller" && (
          <div>
            <h2 className="font-poppins font-bold text-lg text-text-1 mb-4">My Listings</h2>
            <div className="space-y-2">
              {myListings.map((l, i) => (
                <div key={i} className="card-warm p-4 flex items-center gap-4">
                  <span className="text-2xl">{l.emoji}</span>
                  <div className="flex-1">
                    <p className="font-poppins font-bold text-sm text-text-1">{l.title}</p>
                    <p className="text-xs text-text-3 font-nunito">{l.date}</p>
                  </div>
                  <span className="font-poppins font-bold text-green-brand text-sm">{l.price}</span>
                  <span className={`text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full ${
                    l.status === "Live" ? "bg-green-light text-green-brand" :
                    l.status === "Sold" ? "bg-muted text-text-3" :
                    "bg-yellow-light text-yellow-dark"
                  }`}>{l.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
