// src/constants.ts — mirrored from src/constants.py

export const SUPPORTED_LANGUAGES = ["English", "हिंदी", "ಕನ್ನಡ", "தமிழ்", "తెలుగు", "मराठी"] as const;
export type Language = typeof SUPPORTED_LANGUAGES[number];

export const CROP_CATEGORIES = ["Vegetables", "Fruits", "Grains", "Leafy"] as const;
export type CropCategory = typeof CROP_CATEGORIES[number];

export const AUDIT_STATUS = ["Passed", "Warning", "Failed"] as const;
export type AuditStatus = typeof AUDIT_STATUS[number];

export const NEWS_CATEGORIES = [
  "Market", "Weather", "Policy", "Commodity",
  "Technology", "Export", "Pest Alert", "Finance"
] as const;

export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const NAV_KEYS = ["Home", "AI Lab", "Dashboard", "Marketplace", "Trace", "Community", "Audit", "News"] as const;
export type NavKey = typeof NAV_KEYS[number];
