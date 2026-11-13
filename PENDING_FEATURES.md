# Pending Features & Future Phase Roadmap — Pooja Bhandar

This document tracks all features, infrastructure enhancements, and architectural components scheduled for implementation following Phase 0 stakeholder sign-off.

---

## 🗺️ Master Roadmap

### Phase 1: Real Database & REST API Infrastructure
- [ ] Connect frontend to live Express.js backend via `NEXT_PUBLIC_API_URL`.
- [ ] Spin up MongoDB instance (via Docker Compose or managed cluster).
- [ ] Seed database with initial 24+ products, 8 categories, and 6 Pandits.
- [ ] Implement Mongoose schema validation and indexing for text search.
- [ ] Migrate `mockData.ts` queries to backend REST endpoints.

### Phase 2: Production Authentication & User Accounts
- [ ] JWT authentication with HTTP-only secure cookies and refresh token rotation.
- [ ] Bcrypt password hashing (pre-save hook already drafted in `backend/src/models/User.ts`).
- [ ] Devotee registration & login with email/SMS OTP verification.
- [ ] Saved addresses CRUD (multiple addresses per account, default address selection).
- [ ] Server-side user wishlist synchronization.

### Phase 3: Payment Gateway & Payment Screenshot OCR
- [ ] Razorpay / Cashfree / Stripe integration for UPI, Credit/Debit cards, Net Banking.
- [ ] QR code-based UPI payment with screenshot upload.
- [ ] Tesseract.js OCR microservice in `backend` to parse UPI transaction IDs and amounts from payment screenshots.
- [ ] Admin verification queue for manual review of ambiguous receipts.

### Phase 4: Order Management & Logistics Integration
- [ ] Order state lifecycle machine (`pending_payment` → `confirmed` → `processing` → `shipped` → `delivered`).
- [ ] Shipping provider API integration (Shiprocket / Delhivery / India Post) for live courier rates and tracking webhooks.
- [ ] Automated SMS & WhatsApp notifications for order confirmation and dispatch milestones.
- [ ] Automated invoice generation (PDF) with GST calculation.

### Phase 5: Production Pandit Platform
- [ ] Pandit partner onboarding portal with KYC verification and certificate uploads.
- [ ] Dynamic calendar availability and slot blocking.
- [ ] Automated Pandit assignment and SMS/WhatsApp booking alert triggers.
- [ ] Direct Pandit-customer communication channel.

### Phase 6: Cloud Asset Storage & Image Optimization
- [ ] Cloudflare R2 bucket integration for user uploads (payment screenshots, custom pooja photos).
- [ ] Sharp image processing pipeline (WebP/AVIF compression, multi-size thumbnail generation).
- [ ] Pre-signed upload URLs for secure direct-to-storage client uploads.

### Phase 7: Production PWA & Serwist Advanced Caching
- [ ] Serwist service worker integration with Workbox v7.
- [ ] Background sync for offline shopping actions.
- [ ] Web Push Notifications for festival reminders and delivery updates.

### Phase 8: Hardened Administration & Analytics
- [ ] Role-Based Access Control (Admin, Store Manager, Support Agent, Pandit Coordinator).
- [ ] Sales analytics charts (Revenue by category, festival seasonal spikes, average order value).
- [ ] Real-time inventory replenishment alerts.
- [ ] Multi-vendor inventory management.

### Phase 9: VPS Deployment & Caddy Reverse Proxy
- [ ] Low-cost VPS deployment script (Ubuntu 24.04 LTS).
- [ ] Caddyfile configuration for automatic HTTPS (Let's Encrypt), HTTP/3 support, and rate limiting.
- [ ] Docker Compose orchestration for frontend, backend, and MongoDB.
- [ ] Automated database backup cron jobs.
