export interface LivestockListing {
  id: string;
  type: "livestock";
  animalType: "cow" | "buffalo" | "goat" | "sheep" | "poultry" | "bull";
  breed: string;
  age: { years: number; months: number };
  gender: "female" | "male" | "calf";
  colour: string;
  weightKg: number;
  milkYieldLiters?: number;
  lactationNumber?: string;
  calvingDate?: string;
  pregnancyStatus: "pregnant" | "not_pregnant" | "unknown";
  vaccinationStatus: "full" | "partial" | "none";
  vetCertificate?: string;
  healthIssues?: string;
  purpose: string[];
  price: number;
  negotiable: boolean;
  district: string;
  state: string;
  description: string;
  sellerId: string;
  sellerName: string;
  sellerVerified: boolean;
  mlVerified: boolean;
  promoted: boolean;
  addedDaysAgo: number;
}

export interface PetListing {
  id: string;
  type: "pet";
  petType: "dog" | "cat" | "bird";
  breed: string;
  name?: string;
  age: { years: number; months: number };
  gender: "male" | "female" | "unknown";
  colour: string;
  vaccinated: "yes" | "no" | "partial";
  neutered: boolean;
  microchipped: boolean;
  listingType: "sale" | "adoption";
  price: number;
  district: string;
  state: string;
  description: string;
  sellerId: string;
  sellerName: string;
  sellerVerified: boolean;
  promoted: boolean;
  addedDaysAgo: number;
}
