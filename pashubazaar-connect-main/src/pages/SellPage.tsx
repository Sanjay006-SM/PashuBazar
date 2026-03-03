import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Lock, ArrowLeft, ArrowRight, Check } from "lucide-react";

const steps = ["Animal Type", "Details", "Media", "Price & Publish"];

const animalTypes = [
  { key: "cow", emoji: "🐄", label: "Cow" },
  { key: "buffalo", emoji: "🦬", label: "Buffalo" },
  { key: "goat", emoji: "🐐", label: "Goat" },
  { key: "calf", emoji: "🐮", label: "Calf" },
  { key: "sheep", emoji: "🐑", label: "Sheep" },
  { key: "poultry", emoji: "🐓", label: "Poultry" },
  { key: "bull", emoji: "🐂", label: "Bull/Ox" },
];

const petTypes = [
  { key: "dog", emoji: "🐕", label: "Dog" },
  { key: "cat", emoji: "🐈", label: "Cat" },
  { key: "bird", emoji: "🦜", label: "Bird" },
];

const SellPage = () => {
  const { role } = useAuthStore();
  const navigate = useNavigate();
  const [category, setCategory] = useState<"livestock" | "pet" | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnimal, setSelectedAnimal] = useState("");
  const [breed, setBreed] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(false);

  if (role === "buyer" || !role) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-text-3" />
          </div>
          <h2 className="font-poppins font-bold text-xl text-text-1 mb-2">This feature is for Sellers only</h2>
          <p className="text-text-3 font-nunito text-sm mb-6">Switch to Seller account to post listings</p>
          <div className="flex gap-3">
            <button onClick={() => navigate("/")} className="btn-brand text-sm">Switch to Seller</button>
            <button onClick={() => navigate("/marketplace")} className="border border-border text-text-2 font-poppins font-bold text-sm rounded-xl px-6 py-3 hover:bg-muted transition-colors">Browse Listings</button>
          </div>
        </div>
      </div>
    );
  }

  if (published) {
    const listingId = `G${Math.floor(1000 + Math.random() * 9000)}`;
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-24 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-green-brand flex items-center justify-center mb-4">
            <Check className="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 className="font-poppins font-bold text-2xl text-text-1 mb-1">Listing Published Successfully!</h2>
          <p className="text-text-3 font-nunito text-sm mb-1">Listing ID: {listingId}</p>
          <div className="flex gap-3 mt-6">
            <button onClick={() => navigate(`/listing/${listingId}`)} className="btn-brand text-sm">View My Listing</button>
            <button onClick={() => { setPublished(false); setCurrentStep(0); setCategory(null); }} className="border border-border text-text-2 font-poppins font-bold text-sm rounded-xl px-6 py-3">Post Another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="font-poppins font-black text-2xl text-text-1 mb-1">📋 Post a New Listing</h1>
        <p className="text-sm text-text-3 font-nunito mb-6">Post livestock or a pet — choose your category below</p>

        {!category ? (
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => setCategory("livestock")} className="card-warm p-6 text-left hover-scale">
              <span className="text-4xl">🐄</span>
              <h3 className="font-poppins font-bold text-lg text-text-1 mt-2">Livestock</h3>
              <p className="text-xs text-text-3 font-nunito">Cow · Buffalo · Goat · Calf</p>
              <p className="text-[10px] text-green-brand font-nunito font-bold mt-1">ML camera verified</p>
            </button>
            <button onClick={() => setCategory("pet")} className="card-warm p-6 text-left hover-scale border-purple/30">
              <span className="text-4xl">🐾</span>
              <h3 className="font-poppins font-bold text-lg text-text-1 mt-2">Pet</h3>
              <p className="text-xs text-text-3 font-nunito">Dog · Cat · Bird</p>
              <p className="text-[10px] text-purple font-nunito font-bold mt-1">Gallery upload allowed</p>
            </button>
          </div>
        ) : (
          <>
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-8">
              {steps.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-poppins font-bold ${i < currentStep ? "bg-green-brand text-primary-foreground" :
                      i === currentStep ? "bg-green-brand text-primary-foreground" :
                        "bg-muted text-text-3"
                    }`}>
                    {i < currentStep ? <Check className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className={`text-xs font-nunito ${i === currentStep ? "font-bold text-text-1" : "text-text-3"}`}>{step}</span>
                  {i < steps.length - 1 && <div className="w-8 h-px bg-border" />}
                </div>
              ))}
            </div>

            {/* Step content */}
            <div className="card-warm p-6">
              {currentStep === 0 && (
                <div>
                  <p className="font-poppins font-bold text-sm mb-4">Select {category === "livestock" ? "Animal" : "Pet"} Type</p>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {(category === "livestock" ? animalTypes : petTypes).map((a) => (
                      <button
                        key={a.key}
                        onClick={() => setSelectedAnimal(a.key)}
                        className={`p-4 rounded-xl border-2 text-center transition-colors ${selectedAnimal === a.key
                            ? category === "pet" ? "border-purple bg-purple-light" : "border-green-brand bg-green-light"
                            : "border-border hover:border-green-brand/30"
                          }`}
                      >
                        <span className="text-3xl">{a.emoji}</span>
                        <p className="text-xs font-poppins font-bold mt-1">{a.label}</p>
                      </button>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-poppins font-bold text-text-1">Breed *</label>
                      <input value={breed} onChange={(e) => setBreed(e.target.value)} placeholder="e.g. HF, Sahiwal, Murrah" className="w-full input-warm mt-1 text-sm" />
                    </div>
                  </div>
                </div>
              )}
              {currentStep === 1 && (
                <div className="space-y-3">
                  <p className="font-poppins font-bold text-sm mb-2">Details</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="text-xs font-poppins font-bold text-text-1">Age (Years)</label><input type="number" className="w-full input-warm mt-1 text-sm" /></div>
                    <div><label className="text-xs font-poppins font-bold text-text-1">Age (Months)</label><input type="number" className="w-full input-warm mt-1 text-sm" /></div>
                    <div><label className="text-xs font-poppins font-bold text-text-1">Weight (kg)</label><input type="number" className="w-full input-warm mt-1 text-sm" /></div>
                    <div><label className="text-xs font-poppins font-bold text-text-1">Colour</label><input className="w-full input-warm mt-1 text-sm" /></div>
                  </div>
                  {category === "livestock" && (
                    <div className="grid grid-cols-2 gap-3">
                      <div><label className="text-xs font-poppins font-bold text-text-1">Milk Yield (L/day)</label><input type="number" className="w-full input-warm mt-1 text-sm" /></div>
                      <div><label className="text-xs font-poppins font-bold text-text-1">Lactation</label><select className="w-full input-warm mt-1 text-sm"><option>1st</option><option>2nd</option><option>3rd</option><option>4th</option><option>5th+</option></select></div>
                    </div>
                  )}
                </div>
              )}
              {currentStep === 2 && (
                <div>
                  <p className="font-poppins font-bold text-sm mb-2">{category === "livestock" ? "📸 Live Camera Only" : "📸 Pet Photos"}</p>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                    <span className="text-4xl mb-2 block">📷</span>
                    <p className="text-sm text-text-2 font-nunito font-bold">
                      {category === "livestock" ? "Only live camera photos accepted" : "Min 2, Max 8 photos. Gallery upload allowed."}
                    </p>
                    {category === "livestock" && (
                      <p className="text-[10px] text-orange font-nunito mt-1">⚠️ No gallery uploads. ML verification runs on capture.</p>
                    )}
                    <button className="btn-brand text-xs mt-4" onClick={() => toast.info("Camera would open on mobile device")}>
                      {category === "livestock" ? "📷 Open Camera" : "📁 Upload Photos"}
                    </button>
                  </div>
                </div>
              )}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-poppins font-bold text-text-1">Asking Price (₹) *</label>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full input-warm mt-1 text-lg font-poppins font-bold text-green-brand" placeholder="0" />
                  </div>
                  <div>
                    <label className="text-xs font-poppins font-bold text-text-1">District *</label>
                    <select className="w-full input-warm mt-1 text-sm">
                      <option>Select district</option>
                      <option>Tirupur</option><option>Coimbatore</option><option>Bengaluru</option><option>Chennai</option><option>Vizag</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-poppins font-bold text-text-1">Description *</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} className="w-full input-warm mt-1 text-sm h-24 resize-none" placeholder="Describe health, temperament, feeding, reason for selling..." />
                    <p className="text-right text-[10px] text-text-3">{description.length}/500</p>
                  </div>
                  {category === "pet" && (
                    <div className="bg-yellow-light border border-yellow/30 rounded-xl p-3 text-xs text-text-2 font-nunito">
                      💰 A listing fee of <strong>₹50</strong> applies for pet listings. Your listing goes live immediately after Razorpay payment.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-4">
              {currentStep > 0 && (
                <button onClick={() => setCurrentStep((s) => s - 1)} className="flex items-center gap-1 border border-border text-text-2 font-poppins font-bold text-sm rounded-xl px-6 py-3 hover:bg-muted">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              )}
              {currentStep < 3 ? (
                <button onClick={() => setCurrentStep((s) => s + 1)} className="flex items-center gap-1 btn-brand text-sm ml-auto">
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button onClick={() => { setPublished(true); toast.success("Listing published! 🎉"); }} className="btn-brand text-sm ml-auto">
                  🚀 Publish Listing
                </button>
              )}
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SellPage;
