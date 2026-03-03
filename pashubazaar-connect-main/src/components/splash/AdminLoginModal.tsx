import { useState } from "react";
import { LogIn, X } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface AdminLoginModalProps {
    onClose: () => void;
}

export const AdminLoginModal = ({ onClose }: AdminLoginModalProps) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const login = useAuthStore((s) => s.login);
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login("admin", { name: "Admin", initials: "AD", location: "HQ" }, "livestock");
        toast.success("🔧 Welcome to Admin Panel");
        navigate("/admin");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-text-1/50 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-card rounded-2xl shadow-xl max-w-sm w-full mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between p-5 border-b border-border">
                    <div>
                        <h2 className="font-poppins font-bold text-lg text-text-1">Admin Sign In</h2>
                    </div>
                    <button onClick={onClose} className="text-text-3 hover:text-text-1"><X className="w-5 h-5" /></button>
                </div>

                <form onSubmit={handleLogin} className="p-5 space-y-4">
                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@pashubazaar.com"
                            className="w-full input-warm text-sm"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full input-warm text-sm"
                            required
                        />
                    </div>

                    <button type="submit" className="w-full btn-brand py-3 mt-2 flex items-center justify-center gap-2">
                        <LogIn className="w-4 h-4" /> Sign In as Admin
                    </button>
                </form>
            </div>
        </div>
    );
};
