import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Phone, MessageCircle, Star } from "lucide-react";

const services = [
  { emoji: "🩺", title: "Online Vet Consultation", price: "₹99/Session", cta: "Book Now" },
  { emoji: "🚛", title: "Animal Transport", price: "GPS Tracked", cta: "Book Now" },
  { emoji: "🌾", title: "Feed & Nutrition", price: "Free Guide", cta: "Download" },
  { emoji: "📋", title: "Animal Insurance", price: "Get Quote", cta: "Apply" },
];

const vets = [
  { name: "Dr. Venkatesh Rao", spec: "Large Animal Medicine", rating: 4.9, location: "Hyderabad, TG", langs: ["Telugu", "Hindi"] },
  { name: "Dr. Lakshmi Priya", spec: "Dairy Cattle Specialist", rating: 4.8, location: "Coimbatore, TN", langs: ["Tamil", "English"] },
  { name: "Dr. Manjunath K", spec: "Goat & Sheep Health", rating: 4.7, location: "Bengaluru, KA", langs: ["Kannada", "English"] },
  { name: "Dr. Sridevi N", spec: "Small Animal & Pets", rating: 4.9, location: "Chennai, TN", langs: ["Tamil", "Telugu"] },
  { name: "Dr. Abdul Rasheed", spec: "Poultry Science", rating: 4.6, location: "Vizag, AP", langs: ["Telugu", "Hindi"] },
  { name: "Dr. Meena Kumari", spec: "Reproductive Health", rating: 4.8, location: "Erode, TN", langs: ["Tamil"] },
];

const VetDirectoryPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-poppins font-black text-2xl text-text-1 mb-6">🩺 Veterinary & Farm Services</h1>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {services.map((s) => (
          <div key={s.title} className="card-warm p-5 text-center hover-scale">
            <span className="text-3xl block mb-2">{s.emoji}</span>
            <h3 className="font-poppins font-bold text-sm text-text-1 mb-1">{s.title}</h3>
            <p className="text-xs text-text-3 font-nunito mb-3">{s.price}</p>
            <button className="btn-brand text-xs py-2 px-4 w-full">{s.cta}</button>
          </div>
        ))}
      </div>

      <h2 className="font-poppins font-bold text-lg text-text-1 mb-4">Veterinary Doctors</h2>
      <div className="grid grid-cols-3 gap-4">
        {vets.map((vet) => (
          <div key={vet.name} className="card-warm p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-green-brand flex items-center justify-center text-primary-foreground font-poppins font-bold">{vet.name.split(" ").pop()?.[0]}</div>
              <div>
                <h3 className="font-poppins font-bold text-sm text-text-1">{vet.name}</h3>
                <p className="text-[10px] text-text-3 font-nunito">{vet.spec}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-2 font-nunito mb-2">
              <Star className="w-3 h-3 text-yellow fill-yellow" /> {vet.rating} · 📍 {vet.location}
            </div>
            <div className="flex flex-wrap gap-1 mb-3">
              {vet.langs.map((l) => <span key={l} className="text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full bg-muted text-text-2">{l}</span>)}
            </div>
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-1 text-xs font-poppins font-bold border border-green-brand text-green-brand rounded-lg py-1.5 hover:bg-green-light"><Phone className="w-3 h-3" /> Call</button>
              <button className="flex-1 flex items-center justify-center gap-1 text-xs font-poppins font-bold bg-green-brand text-primary-foreground rounded-lg py-1.5 hover:opacity-90"><MessageCircle className="w-3 h-3" /> WhatsApp</button>
            </div>
          </div>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

export default VetDirectoryPage;
