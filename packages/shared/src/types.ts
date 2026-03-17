export type VerificationLevel = "BASIC" | "EMAIL" | "PHONE" | "ID" | "SOCIAL" | "PREMIUM";

export type TripStatus = "UPCOMING" | "ONGOING" | "COMPLETED" | "CANCELLED";

export type BudgetRange = "BUDGET" | "MODERATE" | "LUXURY" | "FLEXIBLE";

export type FlexibilityLevel = "FIXED" | "FLEXIBLE" | "VERY_FLEXIBLE";

export type LookingFor =
  | "DINING"
  | "SIGHTSEEING"
  | "HIKING"
  | "NIGHTLIFE"
  | "CULTURE"
  | "SHOPPING"
  | "RELAXATION"
  | "ADVENTURE";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profilePhoto?: string;
  bio?: string;
  interests: string[];
  languages: string[];
  verificationLevel: VerificationLevel;
  safetyScore: number;
}

export interface Trip {
  id: string;
  userId: string;
  destination: string;
  startDate: string;
  endDate: string;
  flexibility: FlexibilityLevel;
  budget: BudgetRange;
  travelStyle: string[];
  lookingFor: LookingFor[];
  status: TripStatus;
}

export interface Connection {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED" | "BLOCKED" | "EXPIRED";
  matchScore: number;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  connectionId: string;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface SafetyBuddy {
  id: string;
  userId: string;
  buddyId: string;
  status: "ACTIVE" | "PAUSED" | "EXPIRED" | "ALERT_TRIGGERED" | "RESOLVED";
  checkInFrequency: number;
}

export interface DiningEvent {
  id: string;
  hostId: string;
  destination: string;
  dateTime: string;
  cuisine: string;
  priceRange: string;
  status: "OPEN" | "FULL" | "CANCELLED" | "COMPLETED";
}

export interface Review {
  id: string;
  fromUserId: string;
  toUserId: string;
  rating: number;
  content: string;
  tags: string[];
}