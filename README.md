# Rural Mental Health Connect

Practical telehealth matching for rural US areas with severe provider shortages (Appalachia, rural South, Midwest, Northwest).

## Market (Demand >> Supply)

- Rural areas: ~30 mental health providers per 100k vs 100+ urban.
- 70% of nonmetro Appalachian counties are HPSAs.
- HRSA: 24% RN shortfall rural by 2027; primary care and psych worse.
- High suicide rates, youth, veterans, farmers underserved.
- Telehealth solves distance and stigma. Many patients will pay out-of-pocket or use insurance for access.

**Geo focus**: Start with Appalachian states (KY, WV, TN, VA, NC, OH) or specific rural counties. Expand to any rural HPSA.

## Profit Model

1. **Provider subscription**: $99-299/mo for listing + booking + telehealth tools. Or per-session fee.
2. **Patient booking fee**: $5-15 convenience fee, or take 10-20% of session if cash-pay.
3. **Employer / employer-sponsored**: Sell access packages to rural employers (farms, factories, schools).
4. **Insurance billing support later**.

Cash-pay first is simplest. Many rural patients already pay cash for access.

## Action Plan

1. Deploy on Vercel. Landing page explaining the gap + simple request form.
2. Recruit 5-10 licensed therapists (LPCs, LCSWs, psychologists) willing to do telehealth in target states. Offer free first month.
3. Soft launch: Post in rural Facebook groups, Reddit (r/Appalachia, r/rural), local news. Or partner with Farm Bureau / rural clinics for referrals.
4. Manual matching at first: you review requests and intro via email. Automate later.
5. Add Stripe for paid bookings or provider plans. Use Daily.co or Zoom for video (or just calendar links).
6. Measure: requests → matched sessions → revenue. Iterate on onboarding.

**KISS**: Capture patient need + provider availability. Don't build full EHR. Compliance: note you are a connector, not the provider. HIPAA considerations for any stored data (use BAA-capable tools later).

## Tech

Next.js + Tailwind. Same clean architecture as sibling projects. Easy to extend with Supabase for profiles, Stripe, auth.

## Deploy

```bash
npm install
npm run dev
```

Then Vercel. Add env for notifications later.

This solves real isolation and wait times. Providers get steady remote work. You take a fair cut for connecting them.
