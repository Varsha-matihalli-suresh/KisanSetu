/**
 * pages/KisanSetuApp.tsx
 *
 * This is the full KisanSetu UI. It is a direct port of the original
 * single-file React prototype, refactored to:
 *   1. Use `useStore()` for auth, language, and page state.
 *   2. Replace all mock/static data with real API calls via react-query.
 *   3. Keep all styling, animations, and translations intact.
 *
 * Sub-pages each handle their own API integration:
 *   - LoginPage      → /auth endpoints
 *   - AILabPage      → /crops/diagnose
 *   - DashboardPage  → /dashboard/sensor-data + /dashboard/weather
 *   - MarketplacePage→ /marketplace/listings + /marketplace/cart
 *   - TracePage      → /trace/:batchId
 *   - CommunityPage  → /community/chat
 *   - AuditPage      → /audit/list + /audit/summary
 *   - NewsPage       → /news/feed + /news/mandi-prices
 */

// ─── Re-export the original UI file ──────────────────────────────────────────
// The complete UI implementation lives in KisanSetu.tsx (the original file
// moved here). Import and re-export it so App.tsx has a clean surface.
export { default } from "./KisanSetu";
