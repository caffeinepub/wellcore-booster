# WellCore Booster

## Current State
The site has 9 sections: Hero, Problem, Benefits, How It Works, Lifestyle, Pricing, Social Proof, Subscription, Footer. The Navbar uses a text-based logo. The Hero displays a single product sachet image. There is no flavor differentiation anywhere on the site.

## Requested Changes (Diff)

### Add
- Brand logo image in Navbar (replacing text-only wordmark)
- Flavor selector / product lines section showcasing all 4 flavors: Mulberry, Lime, Tender Coconut, Mango
- Flavor-specific sachet images for each of the 4 flavors
- Flavor switcher in Hero section allowing user to preview each flavor's sachet image

### Modify
- Navbar: Replace text "WellCore" wordmark with the generated logo image
- Hero section: Add interactive flavor selector pills (Mulberry, Lime, Tender Coconut, Mango) that swap the displayed sachet image and update accent color subtly
- Pricing section: Add a flavor selection step before/alongside the pricing cards (user picks their flavor, then selects quantity)

### Remove
- Nothing removed

## Implementation Plan
1. Update Navbar.tsx to use the generated logo image `/assets/generated/wellcore-logo-transparent.dim_400x120.png` in place of the text wordmark
2. Update HeroSection.tsx:
   - Add flavor data array with name, image path, and accent color for each flavor
   - Add useState for selected flavor (default: Mulberry)
   - Render flavor pill selectors below the subheadline
   - Swap the sachet image src based on selected flavor
3. Create a new FlavorSection.tsx component:
   - Section titled "Choose Your Flavour" 
   - 4 flavor cards in a grid, each showing the sachet image, flavor name, flavor description/notes
   - Flavor color accents: Mulberry (purple), Lime (green), Tender Coconut (cream/brown), Mango (orange)
   - Add CTA to pricing section
4. Insert FlavorSection into App.tsx between Benefits and Pricing (or after How It Works)
5. Add flavor color data and images mapping in a shared constants file
