import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { ArrowLeft, Check, Camera, ChevronRight } from "lucide-react";

const petTypes = [
    { key: "dog", label: "Dog", emoji: "🐕" },
    { key: "cat", label: "Cat", emoji: "🐈" },
    { key: "bird", label: "Bird", emoji: "🦜" },
];

const breeds = ["Labrador", "German Shepherd", "Persian", "Indie", "Macaw", "Cockatiel", "Other"];
const districts = ["Tirupur", "Coimbatore", "Bengaluru", "Chennai", "Vizag"];

const SellPetPage = () => {
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const [formData, setFormData] = useState({
        petType: "dog",
        breed: "",
        name: "",
        ageYears: "",
        ageMonths: "",
        gender: "male",
        colour: "",
        vaccinated: "yes",
        neutered: "yes",
        microchipped: "no",
        district: "",
        listingType: "sale",
        price: "",
        description: "Healthy dog, all vaccines updated, vet checkup done last month.",
    });

    const updateForm = (key: string, value: any) => setFormData((prev) => ({ ...prev, [key]: value }));

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header */}
            <div className="bg-card border-b border-border sticky top-0 z-30 px-4 h-14 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate("/sell")} className="text-text-2 hover:text-text-1">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <h1 className="font-poppins font-bold text-lg text-text-1">Post a Pet</h1>
                </div>
                {user && (
                    <div className="w-8 h-8 rounded-full bg-purple flex items-center justify-center text-primary-foreground text-xs font-poppins font-bold">
                        {user.initials}
                    </div>
                )}
            </div>

            {/* Stepper */}
            <div className="bg-card px-4 py-3 border-b border-border flex items-center justify-between overflow-x-auto gap-2">
                {[
                    { num: 1, label: "Type", icon: "✓", done: true },
                    { num: 2, label: "Details", icon: "②", active: true },
                    { num: 3, label: "Photo", icon: "3" },
                    { num: 4, label: "Payment", icon: "4" },
                ].map((step, i) => (
                    <div key={step.num} className="flex items-center gap-2 whitespace-nowrap">
                        <span className={`text-xs font-poppins font-bold ${step.active ? "text-purple" : step.done ? "text-purple" : "text-text-3"
                            }`}>
                            {step.icon} {step.label}
                        </span>
                        {i < 3 && <ChevronRight className="w-3 h-3 text-border mx-1" />}
                    </div>
                ))}
            </div>

            <div className="max-w-xl mx-auto px-4 py-6 space-y-6">

                {/* Type selector */}
                <div className="grid grid-cols-3 gap-3">
                    {petTypes.map((c) => (
                        <button
                            key={c.key}
                            onClick={() => updateForm("petType", c.key)}
                            className={`py-3 rounded-xl border-2 text-center transition-colors ${formData.petType === c.key
                                ? "border-purple bg-purple-light text-purple font-bold"
                                : "border-border text-text-2 hover:border-purple/30"
                                }`}
                        >
                            <span className="text-2xl block mb-1">{c.emoji}</span>
                            <span className="text-xs font-nunito">{c.label}</span>
                        </button>
                    ))}
                </div>

                {/* Details card */}
                <div className="card-warm p-4 space-y-4">
                    <h3 className="text-sm font-poppins font-bold text-purple mb-2">Pet Details</h3>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Breed</label>
                        <select value={formData.breed} onChange={(e) => updateForm("breed", e.target.value)} className="w-full input-warm text-sm">
                            <option value="">Select breed</option>
                            {breeds.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Pet Name (Optional)</label>
                        <input value={formData.name} onChange={(e) => updateForm("name", e.target.value)} className="w-full input-warm text-sm" placeholder="e.g. Bruno" />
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
                                { val: "male", label: "Male" },
                                { val: "female", label: "Female" },
                                { val: "unknown", label: "Unknown" },
                            ].map((g) => (
                                <button
                                    key={g.val}
                                    onClick={() => updateForm("gender", g.val)}
                                    className={`flex-1 py-2 rounded-xl text-xs font-nunito font-bold border ${formData.gender === g.val ? "bg-purple-light border-purple text-purple" : "bg-card border-border text-text-2"}`}
                                >
                                    {g.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Colour / Markings</label>
                        <input value={formData.colour} onChange={(e) => updateForm("colour", e.target.value)} className="w-full input-warm text-sm" placeholder="e.g. Golden" />
                    </div>

                    {/* Purple toggles section */}
                    <div className="space-y-3 pt-2">
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Vaccinated?</label>
                            <div className="flex gap-2">
                                {[
                                    { val: "yes", label: "Yes ✓" },
                                    { val: "no", label: "No" },
                                    { val: "partial", label: "Partial" },
                                ].map((g) => (
                                    <button key={g.val} onClick={() => updateForm("vaccinated", g.val)} className={`flex-1 py-1.5 rounded-xl text-xs font-nunito font-bold border ${formData.vaccinated === g.val ? "bg-purple-light border-purple text-purple" : "bg-card border-border text-text-2"}`}>
                                        {g.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Neutered / Spayed?</label>
                            <div className="flex gap-2">
                                {[
                                    { val: "yes", label: "Yes ✓" },
                                    { val: "no", label: "No" },
                                ].map((g) => (
                                    <button key={g.val} onClick={() => updateForm("neutered", g.val)} className={`flex-1 py-1.5 rounded-xl text-xs font-nunito font-bold border ${formData.neutered === g.val ? "bg-purple-light border-purple text-purple" : "bg-card border-border text-text-2"}`}>
                                        {g.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Microchipped?</label>
                            <div className="flex gap-2">
                                {[
                                    { val: "yes", label: "Yes ✓" },
                                    { val: "no", label: "No" },
                                ].map((g) => (
                                    <button key={g.val} onClick={() => updateForm("microchipped", g.val)} className={`flex-1 py-1.5 rounded-xl text-xs font-nunito font-bold border ${formData.microchipped === g.val ? "bg-purple-light border-purple text-purple" : "bg-card border-border text-text-2"}`}>
                                        {g.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Purpose & Pricing */}
                <div className="card-warm p-4 space-y-4">
                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">District</label>
                        <select value={formData.district} onChange={(e) => updateForm("district", e.target.value)} className="w-full input-warm text-sm">
                            <option value="">Select district</option>
                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Listing Type</label>
                        <div className="flex gap-2">
                            {[
                                { val: "sale", label: "💰 For Sale" },
                                { val: "adoption", label: "💜 For Adoption" },
                            ].map((g) => (
                                <button
                                    key={g.val}
                                    onClick={() => updateForm("listingType", g.val)}
                                    className={`flex-1 py-2 rounded-xl text-xs font-nunito font-bold border ${formData.listingType === g.val ? "bg-purple-light border-purple text-purple" : "bg-card border-border text-text-2"}`}
                                >
                                    {g.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {formData.listingType === "sale" && (
                        <div>
                            <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Price (INR)</label>
                            <input type="number" value={formData.price} onChange={(e) => updateForm("price", e.target.value)} className="w-full input-warm h-12 text-xl font-poppins font-bold text-purple" placeholder="0" />
                        </div>
                    )}

                    <div>
                        <label className="text-xs font-poppins font-bold text-text-1 block mb-1">Health Notes</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => updateForm("description", e.target.value)}
                            className="w-full input-warm text-sm h-24 resize-none"
                            maxLength={500}
                        />
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={() => navigate("/sell/upload")}
                    className="w-full bg-purple hover:bg-purple/90 text-primary-foreground py-4 rounded-xl text-sm font-poppins font-bold flex items-center justify-center gap-2 transition-colors"
                >
                    Continue → Capture Photo <Camera className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default SellPetPage;
