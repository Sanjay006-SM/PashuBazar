import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { LogOut, ShoppingCart, Store, Shield } from "lucide-react";
import { toast } from "sonner";

const Navbar = () => {
  const { isLoggedIn, role, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Signed out successfully");
    navigate("/");
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <Link to="/marketplace" className="flex items-center gap-1.5">
          <div className="w-8 h-8">
            <svg viewBox="0 0 80 90" className="w-full h-full">
              <path d="M40 5 L72 20 L72 55 Q72 75 40 88 Q8 75 8 55 L8 20 Z" fill="#0f5228" />
              <text x="40" y="58" textAnchor="middle" fill="white" fontFamily="Poppins" fontWeight="900" fontSize="36">P</text>
            </svg>
          </div>
          <div className="flex items-baseline">
            <span className="font-poppins font-black text-lg text-text-1">Pashu</span>
            <span className="font-poppins font-black text-lg text-green-brand">Bazaar</span>
          </div>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-6 text-sm font-nunito font-semibold text-text-2">
          <Link to="/marketplace" className="hover:text-green-brand transition-colors flex items-center gap-1">
            🛒 Marketplace
          </Link>
          {role === "seller" && (
            <Link to="/sell" className="hover:text-green-brand transition-colors flex items-center gap-1">
              💰 Sell / Post
            </Link>
          )}
          <Link to="/price-trends" className="hover:text-green-brand transition-colors flex items-center gap-1">
            📊 Price Trends
          </Link>
          <Link to="/vet-directory" className="hover:text-green-brand transition-colors flex items-center gap-1">
            🩺 Vet Directory
          </Link>
          <Link to="/help" className="hover:text-green-brand transition-colors flex items-center gap-1">
            ℹ️ Help
          </Link>
          {role === "admin" && (
            <Link to="/admin" className="text-red hover:text-red/80 font-bold transition-colors flex items-center gap-1">
              🔧 Admin Panel
            </Link>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {isLoggedIn && user ? (
            <>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-brand flex items-center justify-center text-primary-foreground text-xs font-poppins font-bold">
                  {user.initials}
                </div>
                <div className="text-xs">
                  <p className="font-poppins font-bold text-text-1">{user.name}</p>
                  <p className="text-text-3">{user.location}</p>
                </div>
              </div>
              {role === "seller" && (
                <Link to="/sell" className="btn-brand text-xs py-2 px-4">+ Sell / Adopt</Link>
              )}
              <button onClick={handleLogout} className="text-text-3 hover:text-destructive transition-colors p-1.5">
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="text-sm font-nunito font-semibold text-green-brand hover:underline">Sign In</Link>
              {role !== "buyer" && (
                <Link to="/sell" className="btn-brand text-xs py-2 px-4">+ Sell / Adopt</Link>
              )}
            </>
          )}
        </div>
      </div>

      {/* Role badge */}
      {isLoggedIn && role && (
        <div className="flex justify-center py-1 bg-muted/50">
          <span className={`text-xs font-nunito font-bold px-3 py-0.5 rounded-full ${role === "buyer" ? "bg-blue-100 text-blue-700" :
              role === "seller" ? "bg-green-light text-green-brand" :
                "bg-red-light text-red"
            }`}>
            {role === "buyer" ? "🛒 Browsing as Buyer" : role === "seller" ? "🏪 Posting as Seller" : "🔧 Admin Mode"}
          </span>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
