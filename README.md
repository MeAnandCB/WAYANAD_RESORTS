# Wayanad Wild — camping & experiences platform

Next.js 15 (App Router) · React 19 · Tailwind CSS · Framer Motion · PostgreSQL (Prisma) · Razorpay · Google Maps · Cloudinary.

Two connected interfaces in one app:

| Area | Path |
|---|---|
| Public website + user account | `/`, `/events`, `/resorts`, `/community`, `/videos`, `/about`, `/contact`, `/login`, `/register`, `/account/*` |
| Admin "Studio" (role-based) | `/admin/*` |

## 1. Run it locally

```bash
npm install
docker compose up -d          # PostgreSQL 16 on :5432  (or point DATABASE_URL at any Postgres)
cp .env.example .env          # then edit — at minimum set AUTH_SECRET
npm run db:setup              # creates tables + seeds roles, admin, resorts, events, media
npm run dev                   # http://localhost:3000
```

Seeded logins (change immediately in production):

| Role | Email | Password |
|---|---|---|
| Super admin | `admin@wayanadwild.in` | `ChangeMe#2026` (from `SEED_ADMIN_*` in `.env`) |
| Guest | `guest@example.com` | `Guest#12345` |

### Payments in development
With **no** `RAZORPAY_KEY_ID/SECRET` set and `NODE_ENV !== production`, checkout runs in a clearly-labelled **demo mode** (simulated payment, same seat-hold/confirmation logic) so you can test the whole flow. In production this mode does not exist — bookings return "payments unavailable" until real keys are configured.

To go live: add Razorpay keys to `.env`, and in the Razorpay dashboard add a webhook to `https://YOUR_DOMAIN/api/payments/webhook` (events `payment.captured`, `payment.failed`) with the secret in `RAZORPAY_WEBHOOK_SECRET`.

### Media storage
Set `CLOUDINARY_*` to store uploads (images + video) in the cloud. Without them, uploads fall back to `public/uploads` **in development only**.

## 2. How the important parts work

* **Seats can't be oversold.** Booking locks the event row (`SELECT … FOR UPDATE`), re-checks capacity, and holds seats for 15 minutes. Unpaid holds are released automatically on the next booking attempt.
* **Payment verification.** The server creates the Razorpay order (amount is computed server-side only), verifies the checkout HMAC signature, then re-fetches the payment from Razorpay to confirm order, amount and status. The webhook settles payments if the browser never returned. Settlement is idempotent.
* **Only approved resorts go live.** A resort can be published only with an `APPROVED`, in-date partnership. Suspending/expiring a partnership un-publishes the resort and reverts its upcoming events to Draft.
* **Cancellations.** Guests request; admins approve with a refund (policy default 100% ≥14 days, 50% 7–13 days, 0% under 7; overridable). Refunds go through Razorpay and release the seats. Cancelling an event queues full refunds for every guest.
* **RBAC.** Roles: Super admin (`*`), Admin, Content editor, Guest. Permissions are checked in the API on every request *and* in page guards; `middleware.ts` is only a coarse first gate.
* **Admin without a developer.** Events, resorts, categories, partnerships, gallery, reviews, users, notifications and the website copy (hero, about, contact details, Instagram strip, policy) are all editable from `/admin`. Excel exports: `/admin/reports`.

## 3. Deploying
Any Node host + Postgres (Vercel + Neon/Supabase, Railway, Render, a VPS…). Set the `.env` variables, run `npx prisma db push` once, then `npm run build && npm start`. Set a strong `AUTH_SECRET`; set `NEXT_PUBLIC_SITE_URL`.

> Swap the seeded sample photography (Unsplash) and the sample film for your own through **Admin → Gallery / Website content**.
> The in-memory rate limiter is per-instance; use Redis/Upstash if you run several instances.
