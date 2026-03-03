import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { ArrowLeft, Check, Camera, UploadCloud, ChevronRight } from "lucide-react";

const livestockCategories = [
    { key: "cow", label: "Cattle", emoji: "🐄" },
    { key: "buffalo", label: "Buffalo", emoji: "🦬" },
    { key: "goat", label: "Goat", emoji: "🐐" },
    { key: "sheep", label: "Sheep", emoji: "🐑" },
    { key: "poultry", label: "Poultry", emoji: "🐓" },
    { key: "bull", label: "Bull/Ox", emoji: "🐂" },
];

const subCategories = ["Dairy", "Breeding", "Pregnant", "Male/Bull"];

const breeds = ["HF Cross", "Gir", "Sahiwal", "Jersey Cross", "Kankrej", "Murrah", "Boer", "Tellicherry", "Kadaknath", "Nellore", "Other"];
const districts = ["Tirupur", "Coimbatore", "Bengaluru", "Chennai", "Vizag", "Madurai", "Salem"];

const SellLivestockPage = () => {
    const navigate = useNavigate();
    const { role, user } = useAuthStore();

    const [currentStep, setCurrentStep] = useState(2); // Start at Details per requirements
    const [formData, setFormData] = useState({
        animalType: "cow",
        subCategories: [] as string[],
        breed: "",
        ageYears: "",
        ageMonths: "",
        gender: "female",
        colour: "",
        weightKg: "",
        batchQty: "",
        milkYield: "",
        lactation: "1st Lactation",
        calvingDate: "",
        milkingSessions: "2× daily",
        pregnancy: "not_pregnant",
        monthsPregnant: "",
        expectedCalving: "",
        vaccination: "full",
        lastVaccination: "",
        nextDue: "",
        healthIssues: "",
        purpose: [] as string[],
        price: "",
        negotiable: false,
        district: "",
        description: "",
        fileUploaded: null as string | null,
    });

    const updateForm = (key: string, value: any) => setFormData((prev) => ({ ...prev, [key]: value }));

    const toggleArray = (field: "subCategories" | "purpose", val: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: prev[field].includes(val) ? prev[field].filter((x) => x !== val) : [...prev[field], val],
        }));
    };

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header */}
            <div className="bg-card border-b border-border sticky top-0 z-30 px-4 h-14 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate("/sell")} className="text-text-2 hover:text-text-1">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <h1 className="font-poppins font-bold text-lg text-text-1">Post Livestock</h1>
                </div>
                {user && (
                    <div className="w-8 h-8 rounded-full bg-green-brand flex items-center justify-center text-primary-foreground text-xs font-poppins font-bold">
                        {user.initials}
                    </div>
                )}
            </div>

            {/* Stepper */}
            <div className="bg-card px-4 py-3 border-b border-border flex items-center justify-between overflow-x-auto gap-2">
                {[
                    { num: 1, label: "Category", icon: "✓", done: true },
                    { num: 2, label: "Details", icon: "②", active: true },
                    { num: 3, label: "Photos", icon: "3" },
                    { num: 4, label: "Publish", icon: "4" },
                ].map((step, i) => (
                    <div key={step.num} className="flex items-center gap-2 whitespace-nowrap">
                        <span className={`text-xs font-poppins font-bold ${step.active ? "text-green-brand" : step.done ? "text-green-brand" : "text-text-3"
                            }`}>
                            {step.icon} {step.label}
                        </span>
                        {i < 3 && <ChevronRight className="w-3 h-3 text-border mx-1" />}
                    </div>
                ))}
            </div>

            <div className="max-w-xl mx-auto px-4 py-6 space-y-6">

                {/* SECTION A — Main Category */}
                <div>
                    <h3 className="text-sm font-poppins font-bold text-text-1 mb-2">📂 Main Category</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {livestockCategories.map((c) => (
                            <button
                                key={c.key}
                                onClick={() => updateForm("animalType", c.key)}
                                className={`py-3 rounded-xl border-2 text-center transition-colors ${formData.animalType === c.key
                                    ? "border-green-brand bg-green-light text-green-brand font-bold"
                                    : "border-border text-text-2 hover:border-green-brand/30"
                                    }`}
                            >
                                <span className="text-2xl block mb-1">{c.emoji}</span>
                                <span className="text-xs font-nunito">{c.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* SECTION B — Sub Category */}
                <div>
                    <h3 className="text-sm font-poppins font-bold flex items-center gap-2 mb-2">
                        <span className="w-1 h-4 bg-yellow/80 rounded-full inline-block"></span>
                        Sub Category <span className="text-xs text-text-3 font-normal font-nunito">(select all that apply)</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {subCategories.map((cat) => {
                            const selected = formData.subCategories.includes(cat);
                            return (
                                <button
                                    key={cat}
                                    onClick={() => toggleArray("subCategories", cat)}
                                    className={`px-4 py-1.5 rounded-full text-xs font-nunito font-semibold border transition-colors ${selected ? "bg-green-brand text-primary-foreground border-green-brand" : "bg-card border-border text-text-2 hover:bg-muted"
                                        }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* SECTION C — Animal Details */}
                <div className="card-warm p-4 space-y-4">
                    <h3 className="text-sm font-poppins font-bold text-text-1">🐄 Animal Details</h3>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Breed</label>
                        <select value={formData.breed} onChange={(e) => updateForm("breed", e.target.value)} className="w-full input-warm text-sm">
                            <option value="">Select breed</option>
                            {breeds.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Age (Years)</label>
                            <input type="number" value={formData.ageYears} onChange={(e) => updateForm("ageYears", e.target.value)} className="w-full input-warm text-sm" placeholder="0" />
                        </div>
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Age (Months)</label>
                            <input type="number" value={formData.ageMonths} onChange={(e) => updateForm("ageMonths", e.target.value)} className="w-full input-warm text-sm" placeholder="0" />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Gender</label>
                        <div className="flex gap-2">
                            {[
                                { val: "female", label: "🐄 Female" },
                                { val: "male", label: "🐂 Male/Bull" },
                                { val: "calf", label: "🐮 Calf" },
                            ].map((g) => (
                                <button
                                    key={g.val}
                                    onClick={() => updateForm("gender", g.val)}
                                    className={`flex-1 py-2 rounded-xl text-xs font-nunito font-bold border ${formData.gender === g.val ? "bg-green-light border-green-brand text-green-brand" : "bg-card border-border text-text-2"}`}
                                >
                                    {g.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Body Colour / Markings</label>
                        <input value={formData.colour} onChange={(e) => updateForm("colour", e.target.value)} className="w-full input-warm text-sm" placeholder="e.g. Black with white spot" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Body Weight (kg) ⭐</label>
                            <input type="number" value={formData.weightKg} onChange={(e) => updateForm("weightKg", e.target.value)} className="w-full input-warm text-sm border-green-brand/50 focus:border-green-brand" placeholder="Required" />
                        </div>
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Batch Qty (if group)</label>
                            <input type="number" value={formData.batchQty} onChange={(e) => updateForm("batchQty", e.target.value)} className="w-full input-warm text-sm" placeholder="1" />
                        </div>
                    </div>
                    <p className="text-[10px] text-text-3 font-nunito bg-muted p-2 rounded-lg">💡 For goats/poultry sold in groups, enter batch count above</p>
                </div>

                {/* SECTION D — Dairy Details */}
                <div className="bg-green-50 border border-green-brand/20 border-l-4 border-l-green-brand rounded-xl p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-poppins font-bold text-text-1">🥛 Dairy Details Required for Dairy</h3>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1 text-center">🥛 Milk Yield (Litres/Day) ⭐</label>
                        <input type="number" value={formData.milkYield} onChange={(e) => updateForm("milkYield", e.target.value)} className="w-full input-warm text-lg font-poppins font-bold text-green-brand text-center border-green-brand/50 focus:border-green-brand h-12" placeholder="0" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col flex-1">
                            <label className="text-[10px] font-nunito flex items-center justify-between text-text-2 uppercase tracking-wide mb-1">
                                Lactation Number <span className="text-yellow text-xs">⭐</span>
                            </label>
                            <select value={formData.lactation} onChange={(e) => updateForm("lactation", e.target.value)} className="w-full input-warm text-sm border-green-brand/50">
                                <option>1st Lactation</option><option>2nd Lactation</option><option>3rd Lactation</option><option>4th Lactation</option><option>5th+ Lactation</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Milking Sessions</label>
                            <select value={formData.milkingSessions} onChange={(e) => updateForm("milkingSessions", e.target.value)} className="w-full input-warm text-sm">
                                <option>2× daily</option><option>3× daily</option><option>Once daily</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Last Calving Date ⭐</label>
                        <input type="date" value={formData.calvingDate} onChange={(e) => updateForm("calvingDate", e.target.value)} className="w-full input-warm text-sm border-green-brand/50" />
                    </div>
                </div>

                {/* SECTION E — Pregnancy Status */}
                <div className="card-warm border-l-4 border-l-orange p-4 space-y-4">
                    <h3 className="text-sm font-poppins font-bold text-text-1">🤰 Pregnancy Status <span className="text-yellow">⭐</span></h3>
                    <div className="flex gap-2">
                        {[
                            { val: "pregnant", label: "✓ Pregnant" },
                            { val: "not_pregnant", label: "✗ Not Pregnant" },
                            { val: "unknown", label: "Unknown" },
                        ].map((g) => (
                            <button
                                key={g.val}
                                onClick={() => updateForm("pregnancy", g.val)}
                                className={`flex-1 py-2 rounded-xl text-xs font-nunito font-bold border ${formData.pregnancy === g.val ? "bg-orange-light border-orange text-orange" : "bg-card border-border text-text-2 hover:bg-muted"}`}
                            >
                                {g.label}
                            </button>
                        ))}
                    </div>

                    {formData.pregnancy === "pregnant" && (
                        <div className="grid grid-cols-2 gap-3 pt-2">
                            <div>
                                <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Months Pregnant</label>
                                <input type="number" value={formData.monthsPregnant} onChange={(e) => updateForm("monthsPregnant", e.target.value)} className="w-full input-warm text-sm" placeholder="1-9" />
                            </div>
                            <div>
                                <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Expected Calving</label>
                                <input type="text" value={formData.expectedCalving} onChange={(e) => updateForm("expectedCalving", e.target.value)} className="w-full input-warm text-sm" placeholder="e.g. Next month" />
                            </div>
                        </div>
                    )}
                </div>

                {/* SECTION F — Vaccination & Certificate */}
                <div className="card-warm border-l-4 border-l-blue-500 p-4 space-y-4">
                    <h3 className="text-sm font-poppins font-bold text-text-1">💉 Vaccination <span className="text-yellow">⭐</span></h3>
                    <div className="flex gap-2">
                        {[
                            { val: "full", label: "✓ Fully Vaccinated" },
                            { val: "partial", label: "Partial" },
                            { val: "none", label: "Not Vaccinated" },
                        ].map((g) => (
                            <button
                                key={g.val}
                                onClick={() => updateForm("vaccination", g.val)}
                                className={`flex-1 py-2 rounded-xl text-xs font-nunito font-bold border ${formData.vaccination === g.val ? "bg-blue-50 border-blue-500 text-blue-600" : "bg-card border-border text-text-2 hover:bg-muted"}`}
                            >
                                {g.label}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Last Vaccination</label>
                            <input type="date" value={formData.lastVaccination} onChange={(e) => updateForm("lastVaccination", e.target.value)} className="w-full input-warm text-sm" />
                        </div>
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Next Due</label>
                            <input type="date" value={formData.nextDue} onChange={(e) => updateForm("nextDue", e.target.value)} className="w-full input-warm text-sm" />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Upload Certificate (PDF/Image)</label>
                        {!formData.fileUploaded ? (
                            <button
                                onClick={() => updateForm("fileUploaded", "health_card_verified.pdf")}
                                className="w-full border-2 border-dashed border-blue-400 rounded-xl p-4 flex flex-col items-center justify-center bg-blue-50/50 hover:bg-blue-50 transition-colors"
                            >
                                <UploadCloud className="w-6 h-6 text-blue-500 mb-2" />
                                <span className="text-sm font-poppins font-bold text-blue-600">Upload Certificate (PDF / Image)</span>
                                <span className="text-[10px] text-text-3 font-nunito mt-1">Vet report · Health card · Govt. issued doc</span>
                            </button>
                        ) : (
                            <div className="bg-green-light border border-green-brand/30 rounded-xl p-3 flex items-center justify-between">
                                <span className="text-sm font-nunito font-bold text-green-brand flex items-center gap-2">
                                    <Check className="w-4 h-4" /> ✅ {formData.fileUploaded}
                                </span>
                                <button onClick={() => updateForm("fileUploaded", null)} className="text-xs text-red hover:underline">✕ Remove</button>
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Known Health Issues (if any)</label>
                        <input value={formData.healthIssues} onChange={(e) => updateForm("healthIssues", e.target.value)} className="w-full input-warm text-sm" placeholder="None" />
                    </div>
                </div>

                {/* SECTION G — Purpose & Pricing */}
                <div className="card-warm p-4 space-y-4">
                    <h3 className="text-sm font-poppins font-bold text-text-1">💰 Purpose & Pricing</h3>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-2">Selling Purpose</label>
                        <div className="flex flex-wrap gap-2">
                            {["🥛 Milk Production", "🧬 Breeding", "🌾 Organic Farming", "🥩 Meat"].map((cat) => {
                                const selected = formData.purpose.includes(cat);
                                return (
                                    <button
                                        key={cat}
                                        onClick={() => toggleArray("purpose", cat)}
                                        className={`px-3 py-1.5 rounded-full text-xs font-nunito font-semibold border transition-colors ${selected ? "bg-text-1 text-primary-foreground border-text-1" : "bg-card border-border text-text-2 hover:bg-muted"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Asking Price (₹)</label>
                        <input type="number" value={formData.price} onChange={(e) => updateForm("price", e.target.value)} className="w-full input-warm h-14 text-2xl font-poppins font-bold text-green-brand" placeholder="0" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Negotiable?</label>
                            <div className="flex gap-2">
                                <button onClick={() => updateForm("negotiable", true)} className={`flex-1 py-2 rounded-xl text-xs font-nunito font-bold border ${formData.negotiable ? "bg-green-light border-green-brand text-green-brand" : "bg-card border-border text-text-2"}`}>Yes</button>
                                <button onClick={() => updateForm("negotiable", false)} className={`flex-1 py-2 rounded-xl text-xs font-nunito font-bold border ${!formData.negotiable ? "bg-red-light border-red text-red" : "bg-card border-border text-text-2"}`}>No</button>
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">District / Location</label>
                            <select value={formData.district} onChange={(e) => updateForm("district", e.target.value)} className="w-full input-warm text-sm py-2h-10">
                                <option value="">Select district</option>
                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* SECTION H — Seller's Description */}
                <div className="card-warm border-l-4 border-l-yellow p-4 space-y-3">
                    <h3 className="text-sm font-poppins font-bold text-text-1">📝 Seller's Description</h3>
                    <p className="text-[10px] text-text-3 font-nunito">
                        💡 Write a detailed note about this animal — health, temperament, feeding routine, reason for selling. Buyers trust listings with honest descriptions.
                    </p>
                    <div>
                        <textarea
                            value={formData.description}
                            onChange={(e) => updateForm("description", e.target.value)}
                            className="w-full input-warm text-sm h-32 resize-none"
                            placeholder="e.g. Healthy Gir cow yielding 12L milk daily. Very calm temperament. Selling because we are moving to the city..."
                            maxLength={500}
                        />
                        <p className="text-right text-[10px] text-text-3 font-nunito mt-1">
                            <span className={formData.description.length >= 500 ? "text-red font-bold" : ""}>{formData.description.length}</span> / 500 characters
                        </p>
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={() => navigate("/sell/camera")}
                    className="w-full btn-brand py-4 text-sm font-poppins flex items-center justify-center gap-2"
                >
                    Continue → Add Photos <Camera className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default SellLivestockPage;
