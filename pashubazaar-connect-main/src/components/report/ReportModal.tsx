import { useState } from "react";
import { X } from "lucide-react";
import { useReportsStore } from "@/store/reportsStore";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";

const reasons = [
  "Misleading photos — animal looks different in person",
  "Wrong breed information listed",
  "Exaggerated milk yield / weight claims",
  "Fake listing / animal doesn't exist",
  "Wrong price (changed after contact)",
  "Possible protected / illegal species",
  "Seller is unresponsive or fraudulent",
  "Duplicate listing",
  "Other (specify below)",
];

interface Props {
  listingId: string;
  listingTitle: string;
  listingType: "livestock" | "pets";
  sellerName: string;
  onClose: () => void;
}

export const ReportModal = ({ listingId, listingTitle, listingType, sellerName, onClose }: Props) => {
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const addReport = useReportsStore((s) => s.addReport);
  const user = useAuthStore((s) => s.user);

  const handleSubmit = () => {
    if (!reason) { toast.error("Please select a reason"); return; }
    addReport({
      listingId,
      listingTitle,
      listingType,
      sellerName,
      reporterId: "current-user",
      reporterName: user?.name || "Anonymous",
      reason,
      description,
    });
    toast.success("✅ Report submitted. Our team will review within 24 hours.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-text-1/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-card rounded-2xl shadow-xl max-w-lg w-full mx-4 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="font-poppins font-bold text-lg text-text-1">⚠️ Report this Listing</h2>
            <p className="text-xs text-text-3 font-nunito">Help us keep PashuBazaar safe and accurate</p>
          </div>
          <button onClick={onClose} className="text-text-3 hover:text-text-1"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-muted rounded-xl p-3 text-xs font-nunito">
            <span className="text-text-3">ID: {listingId}</span> · <span className="font-bold text-text-1">{listingTitle}</span> · <span className="text-text-3">Seller: {sellerName}</span>
          </div>

          <div>
            <p className="text-sm font-poppins font-bold text-text-1 mb-2">Report Reason *</p>
            <div className="space-y-1.5">
              {reasons.map((r) => (
                <label key={r} className="flex items-start gap-2 cursor-pointer text-xs font-nunito text-text-2 hover:text-text-1">
                  <input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} className="mt-0.5 accent-red" />
                  {r}
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-poppins font-bold text-text-1 mb-1">Additional Details</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={300}
              placeholder="Provide additional details to help our admin team..."
              className="w-full input-warm text-xs h-20 resize-none"
            />
            <p className="text-right text-[10px] text-text-3">{description.length}/300</p>
          </div>

          <p className="text-[10px] text-text-3 font-nunito">Reported by: {user?.name || "You"} · Your report will be anonymous</p>
        </div>

        <div className="flex gap-3 p-5 border-t border-border">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-poppins font-bold text-text-2 hover:bg-muted transition-colors">Cancel</button>
          <button onClick={handleSubmit} className="flex-1 py-2.5 rounded-xl bg-red text-primary-foreground text-sm font-poppins font-bold hover:opacity-90 transition-opacity">Submit Report</button>
        </div>
      </div>
    </div>
  );
};
