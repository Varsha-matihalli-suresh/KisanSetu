/**
 * api/endpoints.ts — All API call functions, one per feature
 */
import { apiClient } from "./client";

// ── Auth ──────────────────────────────────────────────────────────────────────

export const sendOTP = (phone: string) =>
  apiClient.post("/auth/send-otp", { phone });

export const verifyOTP = (phone: string, otp: string, rememberMe = true) =>
  apiClient.post("/auth/verify-otp", { phone, otp, remember_me: rememberMe });

export const loginEmail = (email: string, password: string, rememberMe = true) =>
  apiClient.post("/auth/login", { email, password, remember_me: rememberMe });

export const registerEmail = (email: string, password: string, name?: string) =>
  apiClient.post("/auth/register", { email, password, name });

export const loginGoogle = (idToken: string, rememberMe = true) =>
  apiClient.post("/auth/google", { id_token: idToken, remember_me: rememberMe });

export const updateLanguage = (language: string) =>
  apiClient.put(`/auth/language?language=${encodeURIComponent(language)}`);

// ── Crops / AI Lab ────────────────────────────────────────────────────────────

export const diagnoseCrop = (file: File) => {
  const form = new FormData();
  form.append("file", file);
  return apiClient.post("/crops/diagnose", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getDiagnosisHistory = () =>
  apiClient.get("/crops/history");

// ── Dashboard ─────────────────────────────────────────────────────────────────

export const getSensorData = (lat = 15.46, lon = 75.01) =>
  apiClient.get(`/dashboard/sensor-data?lat=${lat}&lon=${lon}`);

export const getWeather = (lat = 15.46, lon = 75.01) =>
  apiClient.get(`/dashboard/weather?lat=${lat}&lon=${lon}`);

export const startIrrigation = () =>
  apiClient.post("/dashboard/irrigation/start");

export const stopIrrigation = () =>
  apiClient.post("/dashboard/irrigation/stop");

// ── Marketplace ───────────────────────────────────────────────────────────────

export const getListings = (params?: {
  category?: string; state?: string; group_buy?: boolean; limit?: number; offset?: number;
}) => apiClient.get("/marketplace/listings", { params });

export const createListing = (data: {
  crop_name: string; category: string; quantity_kg: number; price_per_kg: number;
  location: string; state: string; description?: string; is_group_buy?: boolean;
}) => apiClient.post("/marketplace/listings", data);

export const deleteListing = (id: number) =>
  apiClient.delete(`/marketplace/listings/${id}`);

export const getCart = () =>
  apiClient.get("/marketplace/cart");

export const addToCart = (listingId: number, quantityKg = 1.0) =>
  apiClient.post("/marketplace/cart", { listing_id: listingId, quantity_kg: quantityKg });

export const removeFromCart = (itemId: number) =>
  apiClient.delete(`/marketplace/cart/${itemId}`);

// ── Traceability ──────────────────────────────────────────────────────────────

export const traceBatch = (batchId: string) =>
  apiClient.get(`/trace/${batchId}`);

export const createTraceRecord = (data: {
  farmer_name: string; crop: string; origin: string; ai_grade: string;
}) => apiClient.post("/trace/create", data);

// ── Community ─────────────────────────────────────────────────────────────────

export const sendChatMessage = (message: string, sessionId?: string, language = "English") =>
  apiClient.post("/community/chat", { message, session_id: sessionId, language });

export const getChatHistory = (sessionId: string) =>
  apiClient.get(`/community/history/${sessionId}`);

// ── Audit ─────────────────────────────────────────────────────────────────────

export const getAudits = (status?: string) =>
  apiClient.get("/audit/list", { params: status ? { status } : {} });

export const getAuditSummary = () =>
  apiClient.get("/audit/summary");

export const createAudit = (data: {
  farm_name: string; audit_type: string; crop: string; checklist: string[]; score: number;
}) => apiClient.post("/audit/create", data);

// ── News ──────────────────────────────────────────────────────────────────────

export const getNewsFeed = (language = "English", limit = 8) =>
  apiClient.get("/news/feed", { params: { language, limit } });

export const getMandiPrices = (state?: string, crop?: string) =>
  apiClient.get("/news/mandi-prices", { params: { state, crop } });

export const getWeatherAdvisory = (language = "English") =>
  apiClient.get("/news/weather-advisory", { params: { language } });
