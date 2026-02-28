# WellCore Booster

## Current State
New project. No existing code or structure.

## Requested Changes (Diff)

### Add
- Full D2C landing website for WellCore's "Booster" performance shot product
- 9 page sections: Hero, Problem, Benefits, How It Works, Lifestyle, Pricing, Social Proof, Subscription, Footer
- Pricing data stored in backend (single sachet ₹57, pack of 5, pack of 10 with 10% discount)
- Testimonials and social proof data served from backend
- FAQs data served from backend
- Subscription interest capture (email collection) via backend
- Mobile-responsive, conversion-focused layout

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend
- `getProducts()` -- returns pricing tiers (single, pack5, pack10 with discount info)
- `getTestimonials()` -- returns testimonials and influencer quotes
- `getFaqs()` -- returns FAQ entries
- `subscribeEmail(email: Text)` -- saves subscriber email, returns success/error
- `getSubscribers()` -- admin retrieval of subscribers

### Frontend Sections
1. **Hero** -- Full-viewport, headline "Performance Without Preparation.", subheadline, two CTAs (Shop Now / Explore Booster), product sachet image
2. **Problem** -- Headline about energy crashes, three problem cards (long workdays, high-intensity schedules, steady performance need)
3. **Benefits** -- 3-column grid with icons: Sustained Power, Steady Performance, Instant Boost + supporting copy
4. **How It Works** -- 4-step visual flow: Pocket-sized sachet, Instant mix, No prep, Consume anytime
5. **Lifestyle** -- Three persona cards (Corporate professional, Student, Health-conscious individual) with tagline "Built for performance in motion."
6. **Pricing** -- Three pricing cards from backend data, CTAs: Start Your Routine + Subscribe & Save
7. **Social Proof** -- Testimonials from backend, influencer quotes, performance challenge callout
8. **Subscription** -- Email capture form wired to `subscribeEmail`, highlights convenience and savings
9. **Footer** -- About WellCore, Contact, FAQs accordion, Privacy Policy

### Data / Logic
- All content data (testimonials, FAQs, pricing) served from Motoko backend
- Email subscription stored in backend stable storage
- No payment processing in this version (CTAs are intent buttons)
