import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const trends = [
  { emoji: "🐄", name: "HF/Jersey Cow", range: "₹35K–₹85K", change: "+8%", dir: "up", pct: 72, color: "bg-green-brand" },
  { emoji: "🦬", name: "Murrah Buffalo", range: "₹80K–₹1.8L", change: "+12%", dir: "up", pct: 85, color: "bg-blue-500" },
  { emoji: "🐐", name: "Boer Goat", range: "₹8K–₹35K", change: "-3%", dir: "down", pct: 58, color: "bg-yellow-dark" },
  { emoji: "🐮", name: "Gir Calf", range: "₹15K–₹40K", change: "+5%", dir: "up", pct: 48, color: "bg-orange" },
  { emoji: "🐕", name: "Labrador Dog", range: "₹15K–₹40K", change: "0%", dir: "flat", pct: 50, color: "bg-text-3" },
  { emoji: "🦜", name: "Cockatiel/Birds", range: "₹1K–₹8K", change: "+2%", dir: "up", pct: 35, color: "bg-purple" },
];

const districts = [
  { district: "Visakhapatnam", state: "AP", cow: "₹55K", buffalo: "₹1.1L", goat: "₹15K", trend: "↑" },
  { district: "Coimbatore", state: "TN", cow: "₹48K", buffalo: "₹95K", goat: "₹12K", trend: "↑" },
  { district: "Hyderabad", state: "TG", cow: "₹52K", buffalo: "₹1.0L", goat: "₹14K", trend: "→" },
  { district: "Bengaluru", state: "KA", cow: "₹60K", buffalo: "₹1.2L", goat: "₹18K", trend: "↑" },
  { district: "Chennai", state: "TN", cow: "₹45K", buffalo: "₹90K", goat: "₹13K", trend: "↓" },
];

const PriceTrendsPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-poppins font-black text-2xl text-text-1 mb-1">📊 Live Price Trends — South India</h1>
      <p className="text-sm text-text-3 font-nunito mb-6">Updated daily</p>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {trends.map((t) => (
          <div key={t.name} className="card-warm p-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{t.emoji}</span>
              <div>
                <p className="font-poppins font-bold text-sm text-text-1">{t.name}</p>
                <p className="text-xs text-text-3 font-nunito">{t.range}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-2">
              {t.dir === "up" ? <TrendingUp className="w-4 h-4 text-green-brand" /> : t.dir === "down" ? <TrendingDown className="w-4 h-4 text-red" /> : <Minus className="w-4 h-4 text-text-3" />}
              <span className={`text-sm font-poppins font-bold ${t.dir === "up" ? "text-green-brand" : t.dir === "down" ? "text-red" : "text-text-3"}`}>{t.change}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-muted">
              <div className={`h-full rounded-full ${t.color}`} style={{ width: `${t.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <h2 className="font-poppins font-bold text-lg text-text-1 mb-4">District-wise Average Prices</h2>
      <div className="card-warm overflow-hidden">
        <table className="w-full text-xs font-nunito">
          <thead className="bg-muted">
            <tr>{["District", "State", "Avg Cow", "Avg Buffalo", "Avg Goat", "Trend"].map((h) => <th key={h} className="text-left px-4 py-3 font-poppins font-bold text-text-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {districts.map((d) => (
              <tr key={d.district} className="border-t border-border">
                <td className="px-4 py-3 font-bold">{d.district}</td>
                <td className="px-4 py-3">{d.state}</td>
                <td className="px-4 py-3">{d.cow}</td>
                <td className="px-4 py-3">{d.buffalo}</td>
                <td className="px-4 py-3">{d.goat}</td>
                <td className="px-4 py-3">{d.trend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    <Footer />
  </div>
);

export default PriceTrendsPage;
