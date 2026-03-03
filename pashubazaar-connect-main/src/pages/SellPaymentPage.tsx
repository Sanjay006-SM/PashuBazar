import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Banknote, Smartphone, Wallet, Lock, Loader2 } from "lucide-react";

const SellPaymentPage = () => {
    const navigate = useNavigate();
    const [selectedMethod, setSelectedMethod] = useState("upi");
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = () => {
        setIsProcessing(true);
        setTimeout(() => {
            navigate("/sell/success");
        }, 1500);
    };

    const methods = [
        { id: "upi", icon: Smartphone, title: "UPI / Google Pay / PhonePe", subtitle: "Pay using any UPI app" },
        { id: "card", icon: CreditCard, title: "Debit / Credit Card", subtitle: "Visa, Mastercard, RuPay" },
        { id: "netbanking", icon: Banknote, title: "Net Banking", subtitle: "All major banks supported" },
        { id: "wallet", icon: Wallet, title: "Paytm Wallet", subtitle: "Pay from Paytm balance" },
    ];

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="bg-card border-b border-border sticky top-0 z-30 px-4 h-14 flex items-center">
                <button onClick={() => navigate(-1)} className="text-text-2 hover:text-text-1 mr-3">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="font-poppins font-bold text-lg text-text-1">💳 Pay Listing Fee</h1>
            </div>

            <div className="max-w-md mx-auto px-4 py-8">
                <p className="text-center text-sm font-nunito text-text-3 mb-6">One-time fee to post your pet listing</p>

                {/* Summary Card */}
                <div className="bg-card border border-border rounded-2xl p-6 text-center mb-6 shadow-sm">
                    <h2 className="text-4xl font-poppins font-black text-text-1 mb-2">₹50</h2>
                    <p className="text-xs font-nunito text-text-3 mb-4">Listing fee · For Sale · Livestock / Pet Listing</p>

                    <div className="bg-muted rounded-xl p-4 text-left">
                        <div className="flex justify-between mb-2">
                            <span className="text-xs font-nunito text-text-2">Listing Type:</span>
                            <span className="text-xs font-poppins font-bold text-text-1">For Sale / Adoption</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-xs font-nunito text-text-2">Animal:</span>
                            <span className="text-xs font-poppins font-bold text-text-1">Livestock / Pet Listing</span>
                        </div>
                        <div className="h-px bg-border my-2" />
                        <div className="flex justify-between">
                            <span className="text-sm font-poppins font-bold text-text-1">Total to Pay:</span>
                            <span className="text-sm font-poppins font-bold text-green-brand">₹50</span>
                        </div>
                    </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-3 mb-8">
                    {methods.map((m) => (
                        <button
                            key={m.id}
                            onClick={() => setSelectedMethod(m.id)}
                            className={`w-full flex items-center p-4 rounded-xl border-2 transition-colors text-left ${selectedMethod === m.id ? "border-green-brand bg-green-light/30" : "border-border bg-card hover:border-border/80"
                                }`}
                        >
                            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mr-4">
                                <m.icon className="w-5 h-5 text-text-2" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-poppins font-bold text-sm text-text-1">{m.title}</h3>
                                <p className="text-[10px] font-nunito text-text-3">{m.subtitle}</p>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === m.id ? "border-green-brand" : "border-border"}`}>
                                {selectedMethod === m.id && <div className="w-2.5 h-2.5 rounded-full bg-green-brand" />}
                            </div>
                        </button>
                    ))}
                </div>

                <div className="flex items-center justify-center gap-2 text-[10px] text-text-3 font-nunito mb-4">
                    <Lock className="w-3 h-3" /> 🔒 Secured by Razorpay · PCI-DSS Compliant
                </div>

                <button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full btn-brand py-4 flex items-center justify-center text-sm"
                >
                    {isProcessing ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                    ) : (
                        "Pay ₹50 Now"
                    )}
                </button>
            </div>
        </div>
    );
};

export default SellPaymentPage;
