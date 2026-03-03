import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useReportsStore } from "@/store/reportsStore";
import { useListingsStore } from "@/store/listingsStore";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import { BarChart3, AlertTriangle, List, Users, Settings, LogOut, Check, X, Eye } from "lucide-react";

const tabs = [
  { key: "dashboard", label: "Dashboard", icon: BarChart3 },
  { key: "reports", label: "Reported Posts", icon: AlertTriangle },
  { key: "listings", label: "All Listings", icon: List },
  { key: "users", label: "Users", icon: Users },
  { key: "settings", label: "Settings", icon: Settings },
];

const dummyUsers = [
  { name: "Raju Reddy", role: "Seller", location: "Vizag, AP", listings: 3, joined: "Jan 2026" },
  { name: "Kishan Patel", role: "Seller", location: "Amreli, GJ", listings: 5, joined: "Dec 2025" },
  { name: "Priya S", role: "Seller", location: "Coimbatore, TN", listings: 2, joined: "Feb 2026" },
  { name: "Anitha R", role: "Buyer", location: "Chennai, TN", listings: 0, joined: "Jan 2026" },
  { name: "Deepak M", role: "Seller", location: "Bengaluru, KA", listings: 4, joined: "Nov 2025" },
  { name: "Suresh Kumar", role: "Seller", location: "Hisar, RJ", listings: 1, joined: "Feb 2026" },
  { name: "Kavitha P", role: "Buyer", location: "Chennai, TN", listings: 0, joined: "Mar 2026" },
  { name: "Sanjay K", role: "Seller", location: "Tirupur", listings: 2, joined: "Jan 2026" },
];

const AdminPage = () => {
  const { role, logout } = useAuthStore();
  const { reports, resolveReport, getPendingCount } = useReportsStore();
  const { removeListing, suspendListing, livestockListings, petListings } = useListingsStore();
  const [activeTab, setActiveTab] = useState("dashboard");

  if (role !== "admin") return <Navigate to="/marketplace" replace />;

  const pendingCount = getPendingCount();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-60 bg-[#1a1a2e] flex flex-col">
        <div className="p-5">
          <div className="flex items-baseline">
            <span className="font-poppins font-black text-sm text-primary-foreground">Pashu</span>
            <span className="font-poppins font-black text-sm text-yellow">Bazaar</span>
          </div>
          <p className="text-[10px] text-primary-foreground/40 font-nunito">Admin Panel</p>
        </div>
        <nav className="flex-1 px-3">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-nunito font-semibold mb-1 transition-colors ${activeTab === tab.key ? "bg-primary-foreground/10 text-primary-foreground" : "text-primary-foreground/50 hover:text-primary-foreground/80"
                }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.key === "reports" && pendingCount > 0 && (
                <span className="ml-auto bg-red text-primary-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full">{pendingCount}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-primary-foreground/10">
          <div className="flex items-center gap-2 text-xs text-primary-foreground/50 font-nunito">
            <div className="w-7 h-7 rounded-full bg-red flex items-center justify-center text-primary-foreground text-[10px] font-bold">A</div>
            <span>Admin</span>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 bg-background p-6 overflow-y-auto">
        {activeTab === "dashboard" && (
          <div>
            <h1 className="font-poppins font-black text-xl text-text-1 mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: "Total Listings", value: livestockListings.length + petListings.length, color: "border-green-brand" },
                { label: "Pending Reports", value: pendingCount, color: "border-red" },
                { label: "Total Users", value: "12,800", color: "border-blue-400" },
                { label: "Active Listings", value: "3,847", color: "border-green-brand" },
                { label: "New Today", value: "23", color: "border-yellow" },
                { label: "Resolved Issues", value: "148", color: "border-text-3" },
              ].map((stat) => (
                <div key={stat.label} className={`card-warm p-4 border-l-4 ${stat.color}`}>
                  <p className="text-xs text-text-3 font-nunito">{stat.label}</p>
                  <p className="font-poppins font-black text-2xl text-text-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <h3 className="font-poppins font-bold text-sm mb-3">Recent Activity</h3>
            <div className="space-y-2">
              {[
                { icon: "🚨", text: "New report on listing G1723 — Misleading photos", time: "2m ago" },
                { icon: "✅", text: "Listing G1821 — Sahiwal Cow published", time: "15m ago" },
                { icon: "👤", text: "New user registered: Murugan, Coimbatore", time: "1h ago" },
                { icon: "⚡", text: "Listing H2641 boosted to promoted", time: "2h ago" },
              ].map((event, i) => (
                <div key={i} className="card-warm p-3 flex items-center gap-3">
                  <span className="text-lg">{event.icon}</span>
                  <span className="text-xs font-nunito text-text-2 flex-1">{event.text}</span>
                  <span className="text-[10px] text-text-3 font-nunito">{event.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div>
            <h1 className="font-poppins font-black text-xl text-text-1 mb-2">Reported Posts</h1>
            <div className="bg-green-light border border-green-border rounded-xl p-3 text-xs text-text-2 font-nunito mb-6">
              ℹ️ Auto-Publish Policy: Listings go live automatically once payment is confirmed. Admin only reviews posts reported by users.
            </div>

            {reports.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-4xl mb-2">✅</p>
                <p className="font-poppins font-bold text-text-2">No pending reports. All listings are clean!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className={`card-warm overflow-hidden border-l-4 ${report.status === "pending" ? "border-l-red" : "border-l-green-brand"}`}>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{report.listingType === "pets" ? "🐾" : "🐄"}</span>
                          <span className="font-poppins font-bold text-sm text-text-1">{report.listingTitle}</span>
                        </div>
                        <span className={`text-[10px] font-nunito font-bold px-2 py-0.5 rounded-full ${report.status === "pending" ? "bg-red-light text-red" : "bg-green-light text-green-brand"
                          }`}>
                          {report.status === "pending" ? "REPORTED" : "RESOLVED"}
                        </span>
                      </div>
                      <p className="text-[10px] text-text-3 font-nunito mb-3">
                        ID: {report.listingId} · Seller: @{report.sellerName} · {report.listingType}
                      </p>
                      <div className="bg-red-light rounded-xl p-3 mb-3">
                        <p className="text-xs font-nunito font-bold text-red mb-1">🚨 1 user reported this listing</p>
                        <p className="text-xs text-text-2 font-nunito">Reason: {report.reason}</p>
                        {report.description && <p className="text-xs text-text-3 font-nunito mt-1">{report.description}</p>}
                      </div>
                      <div className="flex items-center gap-2 mb-3 text-[10px] text-text-3 font-nunito">
                        <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center font-bold text-text-2">{report.reporterName[0]}</div>
                        @{report.reporterName} · {new Date(report.createdAt).toLocaleDateString()}
                      </div>
                      {report.status === "pending" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => { resolveReport(report.id, "kept"); toast.success("Listing kept"); }}
                            className="flex items-center gap-1 text-xs font-poppins font-bold text-green-brand border border-green-brand rounded-lg px-3 py-1.5 hover:bg-green-light"
                          >
                            <Check className="w-3 h-3" /> Keep Listing
                          </button>
                          <button
                            onClick={() => { resolveReport(report.id, "removed"); removeListing(report.listingId); toast.success("Listing removed"); }}
                            className="flex items-center gap-1 text-xs font-poppins font-bold text-red border border-red rounded-lg px-3 py-1.5 hover:bg-red-light"
                          >
                            <X className="w-3 h-3" /> Remove Listing
                          </button>
                          <button
                            onClick={() => { resolveReport(report.id, "suspended"); suspendListing(report.listingId); toast.success("Listing suspended"); }}
                            className="flex items-center gap-1 text-xs font-poppins font-bold text-orange border border-orange rounded-lg px-3 py-1.5 hover:bg-orange-light"
                          >
                            ⏸ Suspend
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "listings" && (
          <div>
            <h1 className="font-poppins font-black text-xl text-text-1 mb-4">All Listings</h1>
            <div className="card-warm overflow-hidden">
              <table className="w-full text-xs font-nunito">
                <thead className="bg-muted">
                  <tr>
                    {["ID", "Animal", "Breed", "Seller", "Price", "Status"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 font-poppins font-bold text-text-2">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...livestockListings, ...petListings].slice(0, 10).map((l) => (
                    <tr key={l.id} className="border-t border-border">
                      <td className="px-4 py-3">{l.id}</td>
                      <td className="px-4 py-3">{l.type === "livestock" ? (l as any).animalType : (l as any).petType}</td>
                      <td className="px-4 py-3">{(l as any).breed}</td>
                      <td className="px-4 py-3">{l.sellerName}</td>
                      <td className="px-4 py-3 font-bold text-green-brand">₹{l.price.toLocaleString("en-IN")}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-green-light text-green-brand font-bold">Live</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div>
            <h1 className="font-poppins font-black text-xl text-text-1 mb-4">Users</h1>
            <div className="card-warm overflow-hidden">
              <table className="w-full text-xs font-nunito">
                <thead className="bg-muted">
                  <tr>{["Name", "Role", "Location", "Listings", "Joined"].map((h) => <th key={h} className="text-left px-4 py-3 font-poppins font-bold text-text-2">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {dummyUsers.map((u, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="px-4 py-3 flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-green-brand text-primary-foreground flex items-center justify-center text-[10px] font-bold">{u.name[0]}</div>{u.name}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${u.role === "Seller" ? "bg-green-light text-green-brand" : "bg-blue-100 text-blue-700"}`}>{u.role}</span></td>
                      <td className="px-4 py-3">{u.location}</td>
                      <td className="px-4 py-3">{u.listings}</td>
                      <td className="px-4 py-3">{u.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="text-center py-12">
            <Settings className="w-12 h-12 text-text-3 mx-auto mb-3" />
            <p className="font-poppins font-bold text-text-2">Settings coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
