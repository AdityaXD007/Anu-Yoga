# STEP 2: Header menu, "More" menu, footer and hover effects

Look at these first. If one is missing, stop and tell me.
- design/header-footer-reference.png
- design/popups/more-menu.jpg
- design/design-text.md (exact text)

Use the existing shared components, colors and fonts. First tell me what
differs from the design, then fix it. Do not wait for approval.

## Header (1024px and wider)
- White, 88px high, 1px bottom border #D4DBD4.
- Links: Inter 14px, weight 600, #292F2D, about 28px apart: Home, Schedule,
  Pricing, Classes, Teachers, Studio Policy, More (down arrow).
- Active page: #24483B text with a 1px #879782 line under it. The reference
  keeps Home green on every page. Do not copy that. Only the current page is
  active. Class pages count as Classes. Pages inside "More" make More active.
- Book Now: 130 x 49px, #24483B, white 14px text, right arrow.

## "More" menu
- White panel, 335px wide, border #D4DBD4, small rounded corners, soft shadow.
  It opens under More and stays inside the screen.
- 23px padding, label "THE STUDIO", heading "Explore more" (Cormorant Garamond
  42px), square 33px close button.
- 8 rows, 48px each, 13px weight 600 text, arrow on the right, thin line under
  each: Benefits of Yoga, Our Community, Pay It Forward, How to Book Classes,
  Testimonials, Our Gallery, Contact Us, Blog.
- Opens on click. Closes with X, Escape, a click outside, or after choosing a
  link. Fully usable by keyboard.
- If a page does not exist yet, create a simple "Coming soon" page in the site
  style. Reuse existing pages. No duplicates.

## Phone and tablet menu (below 1024px)
- Logo left, menu button right. Full-width menu with all links, the "More"
  links in an opening section, and Book Now at the bottom.
- Touch areas at least 44px high. The page behind must not scroll.

## Footer
- #24483B background, 4 equal columns, about 32px gaps.
- Column labels 10px uppercase #B9D9D0. Links 12px, weight 600, white, 32px
  apart. Copy the text and order from the reference.
- Instagram and Facebook icons in 41px circles, border #527061. If there is no
  real address yet, do not invent one. List it for me.
- Newsletter row between two #527061 lines: white input 47px high, Subscribe
  button #9BBBAA with #24483B text. Validate the email, but do not show a
  success message until a real service is connected.
- Bottom row: "© AnuYoga" left, "Back to top" right, smooth scroll.
- Tablet: 2 columns. Phone: 1 column, input and button stacked.

## Buttons and cards (shared, whole site)
- Normal buttons: 44px high, 12px text, weight 600, 16px side padding.
- Cards: white, 1px #D4DBD4 border, small rounded corners, equal height in each
  row. No dashed borders on images.

## Hover effects (200-300ms, calm, no bouncing)
- Menu links: text turns #24483B, thin line grows from left to right.
- Green buttons: darken to #1A362C, arrow moves 4px right.
- Light buttons: fill #24483B, text turns white, arrow moves 4px.
- Text links with arrows: underline appears, arrow moves 4px.
- Cards with a link: rise 4px, soft shadow, image zooms to 1.04 in its frame.
- Cards without a link: no hover effect.
- "More" rows: light #EAF1EA background, arrow moves 4px.
- Footer links turn #B9D9D0. Social circles fill #B9D9D0 with a dark green icon.
  Subscribe lightens to #B9D9D0.
- Hover only on devices with a mouse. Clear outline for keyboard focus. No
  movement when reduced motion is on.

## Check
- Compare with the reference at 1440px, then check 1024, 768 and 375px.
- Test every menu and footer link, the More menu and the phone menu.
- No sideways scrolling. Run lint and the production build.
- Find what causes the Next.js "Issues" badge on Home. Tell me the exact
  message, and fix it if it is safe.
- Do not change the logo, hero or other page content. Do not commit.
