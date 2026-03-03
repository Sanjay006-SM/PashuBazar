import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

const SellSuccessPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-24 h-24 bg-green-brand rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-brand/20"
                >
                    <Check className="w-12 h-12 text-primary-foreground" strokeWidth={3} />
                </motion.div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-center max-w-md w-full"
                >
                    <h2 className="font-poppins font-black text-2xl text-text-1 mb-2">Your pet listing is now live on PashuBazaar.</h2>
                    <p className="text-sm font-nunito text-text-3 mb-8">Buyers can now find and contact you.</p>

                    <div className="bg-card border border-border rounded-2xl p-5 mb-8 text-left shadow-sm">
                        <h3 className="font-poppins font-bold text-sm text-text-1 mb-1">Listing ID: D001 — Labrador Retriever</h3>
                        <p className="text-xs font-nunito text-text-3 flex items-center gap-1">
                            Expires in 60 days · Payment <span className="text-green-brand font-bold">✓ ₹50</span>
                        </p>
                    </div>

                    <div className="bg-yellow-light border border-yellow/30 rounded-2xl p-5 mb-8 text-left relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Zap className="w-20 h-20 text-yellow" />
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-poppins font-bold text-sm text-text-1 mb-1">💡 Boost your listing to get 3x more views</h3>
                            <p className="text-xs font-nunito text-text-3 mb-4">Silver plan from ₹99 · Gold from ₹199</p>
                            <button
                                onClick={() => navigate("/boost/D001")}
                                className="w-full bg-yellow hover:bg-yellow/90 text-text-1 py-3 rounded-xl font-poppins font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                            >
                                <Zap className="w-4 h-4" /> ⚡ Boost Now
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={() => navigate("/listing/D001")} className="flex-1 btn-brand py-3 text-sm">View My Listing</button>
                        <button onClick={() => navigate("/sell")} className="flex-1 border border-border bg-card hover:bg-muted text-text-2 py-3 rounded-xl font-poppins font-bold text-sm transition-colors">Post Another</button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default SellSuccessPage;
