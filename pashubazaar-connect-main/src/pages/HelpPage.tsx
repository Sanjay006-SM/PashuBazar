import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Phone, MessageCircle, Mail, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "How does ML verification work?", a: "Our ML system analyzes live camera photos to verify animal breed, age, and health markers. This ensures every listing is genuine." },
  { q: "Why live camera only for livestock?", a: "Live camera ensures the animal exists and matches the listing. This prevents fake listings and protects buyers." },
  { q: "How to pay the ₹50 pet listing fee?", a: "After publishing your pet listing, you'll be redirected to Razorpay for secure payment. Your listing goes live immediately after payment." },
  { q: "Can I list from outside South India?", a: "Currently, PashuBazaar focuses on South Indian states. We plan to expand to other regions soon." },
  { q: "How to contact a seller?", a: "Click the WhatsApp or Call button on any listing to directly connect with the seller." },
  { q: "What if a listing is fake?", a: "Use the ⚠️ Report button on any listing card. Our admin team reviews all reports within 24 hours." },
  { q: "How to boost my listing?", a: "Go to your profile, find the listing, and click 'Boost'. Promoted listings appear at the top with an orange banner." },
  { q: "Is my number private?", a: "Your phone number is only shared when a buyer clicks 'Call' or 'WhatsApp'. It's not displayed publicly." },
  { q: "How to delete my listing?", a: "Go to your Profile > My Listings and click the Delete button next to the listing you want to remove." },
  { q: "What animals are not allowed?", a: "Protected species, wildlife, and endangered animals are strictly prohibited. Such listings will be immediately removed." },
];

const HelpPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-poppins font-black text-2xl text-text-1 mb-6">Help & Support</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: <Phone className="w-5 h-5" />, title: "1800-XXX-XXXX", sub: "Toll Free", cta: "Call Now" },
            { icon: <MessageCircle className="w-5 h-5" />, title: "WhatsApp Support", sub: "Quick Response", cta: "Open WhatsApp" },
            { icon: <Mail className="w-5 h-5" />, title: "support@pashubazaar.com", sub: "Email Support", cta: "Send Email" },
          ].map((c) => (
            <div key={c.title} className="card-warm p-5 text-center">
              <div className="w-10 h-10 rounded-full bg-green-light flex items-center justify-center mx-auto mb-3 text-green-brand">{c.icon}</div>
              <p className="font-poppins font-bold text-sm text-text-1">{c.title}</p>
              <p className="text-[10px] text-text-3 font-nunito mb-3">{c.sub}</p>
              <button className="btn-brand text-xs py-2 px-4 w-full">{c.cta}</button>
            </div>
          ))}
        </div>

        <h2 className="font-poppins font-bold text-lg text-text-1 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="card-warm overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4">
                <span className="font-poppins font-bold text-sm text-text-1 text-left">{faq.q}</span>
                {openFaq === i ? <ChevronUp className="w-4 h-4 text-text-3" /> : <ChevronDown className="w-4 h-4 text-text-3" />}
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-text-2 font-nunito animate-fade-in">{faq.a}</div>
              )}
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-12">
          <h2 className="font-poppins font-bold text-lg text-text-1 mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { step: "1", emoji: "📸", title: "Take Photo", desc: "Live camera capture of your animal" },
              { step: "2", emoji: "🤖", title: "ML Verify", desc: "AI verifies breed & health" },
              { step: "3", emoji: "📋", title: "List & Post", desc: "Add details and publish" },
              { step: "4", emoji: "🤝", title: "Connect", desc: "Buyers contact you directly" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-green-brand text-primary-foreground flex items-center justify-center mx-auto font-poppins font-bold text-lg mb-2">{s.step}</div>
                <span className="text-2xl block mb-1">{s.emoji}</span>
                <p className="font-poppins font-bold text-sm text-text-1">{s.title}</p>
                <p className="text-[10px] text-text-3 font-nunito">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HelpPage;
