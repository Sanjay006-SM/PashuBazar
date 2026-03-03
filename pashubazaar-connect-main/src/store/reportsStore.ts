import { create } from 'zustand';

export interface Report {
  id: string;
  listingId: string;
  listingTitle: string;
  listingType: "livestock" | "pets";
  sellerName: string;
  reporterId: string;
  reporterName: string;
  reason: string;
  description: string;
  status: "pending" | "resolved_kept" | "resolved_removed" | "suspended";
  createdAt: string;
}

interface ReportsState {
  reports: Report[];
  addReport: (report: Omit<Report, "id" | "createdAt" | "status">) => void;
  resolveReport: (id: string, action: "kept" | "removed" | "suspended") => void;
  getPendingCount: () => number;
  reportedListingIds: string[];
}

export const useReportsStore = create<ReportsState>((set, get) => ({
  reports: [
    {
      id: "RPT-MOCK-1",
      listingId: "G1723",
      listingTitle: "Gir Cow - High Yield",
      listingType: "livestock",
      sellerName: "Raju Reddy",
      reporterId: "user-1",
      reporterName: "Kishan Patel",
      reason: "Misleading photos — animal looks different in person",
      description: "Pictures look like stock imagery.",
      status: "pending",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: "RPT-MOCK-2",
      listingId: "B001",
      listingTitle: "Rare Bird",
      listingType: "pets",
      sellerName: "Anitha R",
      reporterId: "user-2",
      reporterName: "Sanjay K",
      reason: "Possible protected / illegal species",
      description: "I believe this is a protected species.",
      status: "pending",
      createdAt: new Date(Date.now() - 7200000).toISOString(),
    }
  ],
  reportedListingIds: ["G1723", "B001"],
  addReport: (report) => set((state) => ({
    reports: [...state.reports, {
      ...report,
      id: `RPT-${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString(),
    }],
    reportedListingIds: [...state.reportedListingIds, report.listingId],
  })),
  resolveReport: (id, action) => set((state) => ({
    reports: state.reports.map((r) =>
      r.id === id ? { ...r, status: action === "kept" ? "resolved_kept" : action === "removed" ? "resolved_removed" : "suspended" } : r
    ),
  })),
  getPendingCount: () => get().reports.filter((r) => r.status === "pending").length,
}));
