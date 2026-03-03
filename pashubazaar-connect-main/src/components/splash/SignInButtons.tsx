import { useState } from "react";

interface Props {
  onSignIn: (name: string) => void;
}

export const SignInButtons = ({ onSignIn }: Props) => {
  const [showOtp, setShowOtp] = useState(false);
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleGoogleSignIn = () => {
    onSignIn("GUGAN S");
  };

  const handleSendOtp = () => {
    if (phone.length === 10) setOtpSent(true);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
    if (newOtp.every((d) => d !== "")) {
      setTimeout(() => onSignIn("Mobile User"), 300);
    }
  };

  return (
    <div className="space-y-3">
      {/* Google Sign In */}
      <button
        onClick={handleGoogleSignIn}
        className="w-full flex items-center justify-center gap-3 bg-primary-foreground text-text-1 font-poppins font-extrabold text-sm py-3.5 rounded-2xl shadow-[0_5px_24px_rgba(0,0,0,0.28)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-shadow"
      >
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Sign in with Google
      </button>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-primary-foreground/15" />
        <span className="text-primary-foreground/40 text-xs font-nunito">OR</span>
        <div className="flex-1 h-px bg-primary-foreground/15" />
      </div>

      {!showOtp ? (
        <button
          onClick={() => setShowOtp(true)}
          className="w-full flex items-center justify-center gap-3 bg-primary-foreground/9 text-primary-foreground border border-primary-foreground/20 font-poppins font-extrabold text-sm py-3.5 rounded-2xl hover:bg-primary-foreground/14 transition-colors"
        >
          📱 Sign in with Mobile OTP
        </button>
      ) : (
        <div className="space-y-3">
          {!otpSent ? (
            <div className="flex gap-2">
              <input
                type="tel"
                placeholder="10-digit mobile"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                className="flex-1 px-4 py-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground font-nunito placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-yellow/50"
              />
              <button
                onClick={handleSendOtp}
                disabled={phone.length !== 10}
                className="px-4 py-3 rounded-xl bg-yellow text-green-dark font-poppins font-bold text-sm disabled:opacity-40 hover:opacity-90 transition-opacity"
              >
                Send OTP
              </button>
            </div>
          ) : (
            <div>
              <p className="text-primary-foreground/60 text-xs mb-2 font-nunito">Enter 6-digit OTP sent to +91 {phone}</p>
              <div className="flex gap-2 justify-center">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-11 h-12 text-center rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground font-poppins font-bold text-lg focus:outline-none focus:ring-2 focus:ring-yellow/50"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
