import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Zap, Check, X } from "lucide-react";
import { toast } from "sonner";

const BoostListingPage = () => {
    const navigate = useNavigate();
    const [showPayment, setShowPayment] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<{ id: string; name: string; price: number } | null>(null);

    const handleConfirmPay = () => {
        toast.success("⚡ Listing boosted! PROMOTED badge is now active.");
        navigate("/marketplace");
    };

    const plans = [
        {
            id: "free",
            name: "FREE",
            price: 0,
            duration: "always free",
            features: ["Standard listing position", "60-day listing duration", "3 max concurrent listings"],
            buttonLabel: "Current Plan",
            buttonClass: "bg-muted text-text-3 font-bold py-2 rounded-xl text-center w-full cursor-not-allowed",
            cardClass: "bg-card border-border",
            disabled: true,
        },
        {
            id: "silver",
            name: "🥈 SILVER",
            price: 99,
            duration: "7 days",
            features: ["3x more views", "Highlighted listing card", "Priority in search results"],
            buttonLabel: "Choose Silver",
            buttonClass: "border border-green-brand text-green-brand hover:bg-green-light font-bold py-2 rounded-xl transition-colors w-full",
            cardClass: "bg-card border-border",
            disabled: false,
        },
        {
            id: "gold",
            name: "🥇 GOLD",
            price: 199,
            duration: "14 days",
            features: ["6x more views", "⚡ Promoted badge on card", "Top of search results", "Featured on homepage"],
            buttonLabel: "Choose Gold",
            buttonClass: "bg-green-brand text-primary-foreground hover:bg-green-dark font-bold py-2 rounded-xl transition-colors w-full",
            cardClass: "bg-yellow-light border-yellow border-2 shadow-md relative",
            disabled: false,
            popular: true,
        },
        {
            id: "premium",
            name: "💎 PREMIUM",
            price: 499,
            duration: "30 days",
            features: ["10x more views", "Top position guaranteed", "WhatsApp inquiry alerts", "Priority customer support"],
            buttonLabel: "Choose Premium",
            buttonClass: "border border-green-brand text-green-brand hover:bg-green-light font-bold py-2 rounded-xl transition-colors w-full",
            cardClass: "bg-card border-border",
            disabled: false,
        },
    ];

    return (
        <div className="min-h-screen bg-background pb-20 relative">
            <div className="bg-card border-b border-border sticky top-0 z-30 px-4 h-14 flex items-center">
                <button onClick={() => navigate(-1)} className="text-text-2 hover:text-text-1 mr-3">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="font-poppins font-bold text-lg text-text-1">← Boost Listing</h1>
            </div>

            <div className="max-w-md mx-auto px-4 py-8">
                <div className="flex flex-col items-center mb-8 text-center">
                    <div className="w-16 h-16 bg-yellow-light rounded-full flex items-center justify-center mb-4">
                        <Zap className="w-8 h-8 text-yellow" />
                    </div>
                    <h2 className="font-poppins font-black text-2xl text-text-1">Promote Your Listing</h2>
                    <p className="text-sm font-nunito text-text-3">Get 3x–10x more views and sell faster</p>
                </div>

                <div className="space-y-4">
                    {plans.map((p) => (
                        <div key={p.id} className={`p-5 rounded-2xl border transition-all ${p.cardClass}`}>
                            {p.popular && (
                                <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                                    <span className="bg-orange text-primary-foreground text-[10px] font-poppins font-bold px-2.5 py-1 rounded-full shadow-sm">
                                        POPULAR
                                    </span>
                                </div>
                            )}
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-poppins font-bold text-base text-text-1">{p.name}</h3>
                                    <div className="flex items-baseline gap-1 mt-1">
                                        <span className="font-poppins font-black text-xl text-text-1">₹{p.price}</span>
                                        <span className="text-[10px] font-nunito text-text-3">/ {p.duration}</span>
                                    </div>
                                </div>
                            </div>
                            <ul className="space-y-2 mb-5">
                                {p.features.map((f, i) => (
                                    <li key={i} className="flex items-start gap-2 text-xs font-nunito text-text-2">
                                        <Check className="w-4 h-4 text-green-brand shrink-0" />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                            <button
                                disabled={p.disabled}
                                onClick={() => { setSelectedPlan({ id: p.id, name: p.name, price: p.price }); setShowPayment(true); }}
                                className={p.buttonClass}
                            >
                                {p.buttonLabel}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {showPayment && selectedPlan && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-text-1/50 backdrop-blur-sm" onClick={() => setShowPayment(false)}>
                    <div className="bg-card rounded-2xl shadow-xl max-w-sm w-full mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="p-5 border-b border-border flex items-center justify-between">
                            <h2 className="font-poppins font-bold text-lg text-text-1">Confirm Payment</h2>
                            <button onClick={() => setShowPayment(false)} className="text-text-3 hover:text-text-1"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="p-6 text-center">
                            <p className="text-sm font-nunito text-text-2 mb-6">
                                You are upgrading to <strong className="text-text-1">{selectedPlan.name}</strong> for <strong className="text-green-brand font-poppins text-lg">₹{selectedPlan.price}</strong>
                            </p>
                            <button
                                onClick={handleConfirmPay}
                                className="w-full btn-brand py-3 text-sm flex items-center justify-center gap-2"
                            >
                                Confirm & Pay
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BoostListingPage;
