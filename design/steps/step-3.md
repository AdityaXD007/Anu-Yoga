# STEP 3: Schedule page only

Step 2 must be finished and committed first. If it is not, stop and tell me.

Look at these first. If one is missing, stop and tell me.
- design/schedule-reference.png (full page, with the day pop-up at the bottom)
- design/popups/day-monday.jpg to day-sunday.jpg
- design/design-text.md, section "schedule" and the "day-" sections
- frontend/public/images/schedule-hero.jpg and schedule-planner.jpg

Reuse the existing header, footer, buttons, headings and hover styles. Tell me
what differs from the design, then build it. Do not wait for approval.

## 1. Hero (about 350px high on desktop)
- Background /images/schedule-hero.jpg, cropped to show the woman's head, body
  and arm on the right.
- Soft cream (#F8F7F2) overlay, stronger on the left so the text is clear.
- Left-aligned: label "AnuYoga / NEPAL" (keep these capitals), heading "Class
  Schedule" (Cormorant Garamond, 76px), 17px text, green Book Now button.
- Text: "Browse the timetable layout for in-studio and online classes. Live
  class details will be added before launch."
- Limit the text to about 520px wide so it does not run across her body. This
  is an intended improvement on the design.

## 2. Browse the week (cream background, about 80px top space)
- Label "WEEKLY PLANNER", heading "Browse the week" (55px), 16px text:
  "Timetable preview only. Example rows show the layout, not scheduled classes
  or available spots."
- 7 equal day buttons, Mon to Sun: 36px high, 10px gaps, 13px weight 600 text,
  white with a #D4DBD4 border. Selected day: #9BBBAA. Mon is selected first.
- 3 white class rows, 86px high, 34px apart, 1px #D4DBD4 border. Time slot on
  the left, class name (29px) and details about 184px from the row's left edge,
  outlined Book Now button on the right.
- Every row shows "TIME SLOT" and "Time · Duration". The rows are:
  - Hatha Yoga: Instructor name / In studio / Sample row
  - Vinyasa Yoga: Instructor name / Online / Sample row
  - Yin Yoga: Instructor name / In studio / Sample row

## 3. Day pop-up
- Clicking a day selects it and opens a pop-up, max 430px wide: label "WEEKLY
  PLANNER", full day name (42px), Book Now, square close button.
- Text: "This is a sample timetable. Live class times and availability will be
  added before launch."
- Closes with X, Escape or a click outside. Keep keyboard focus inside while
  open, then return it to the day button.

## 4. Photo and link
- /images/schedule-planner.jpg, full content width, about 235px high. Keep the
  laptop and yoga mat visible.
- Text link "How to book a class" with an arrow, to the How to Book page.

## Content
- Keep the days and rows in one data file, so real classes are easy to add
  later. Do not invent times, teachers or available places.
- All Book Now buttons go to the existing booking page.

## Hover (200-300ms, calm)
- Days: light green #EAF1EA with a darker border. Selected day stays #9BBBAA.
- Rows: border turns #9BBBAA with a very soft shadow, no movement.
- Buttons and links: use the shared effects from Step 2.

## Responsive
- Tablet: smaller heading, 7 days still in one row.
- Phone: heading about 44px, days scroll sideways inside their own row, class
  rows stacked with a full-width Book Now. Touch areas at least 44px high. The
  page itself must not scroll sideways.

## Check
- Compare with the reference at 1440px, then check 1024, 768 and 375px.
- Test all 7 days, the pop-up, every link and keyboard use.
- Add a page title and description. Run lint and the production build.
- Do not change other pages. Do not commit. Show me the result.
