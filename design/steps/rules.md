# Rules for every step

BEFORE YOU START
- Run git status. If frontend has uncommitted work from an earlier step, stop
  and tell me. New files in design/steps are fine, commit them with this step.
- If the pages in the step are already built, do not rebuild them. Compare them
  with the step, fix only what is missing, and tell me what you changed.
- Look at every design picture named in the step. If a file is missing, stop
  and tell me. Otherwise do not wait for approval, build the whole step.

DESIGN
- Pages are in design/pages, photos in design/photos (positions in its
  README.md), exact text in design/design-text.md. Where text and picture
  differ, the picture is right, except for the problems listed in the step.
- Reuse the shared header, footer, hero, cards, buttons, forms, question rows
  and closing section. Extend a shared part instead of copying it.
- Content 1200px wide. Headings Cormorant Garamond: 76px page title, 55px
  section title, 34px card title. Everything else Inter.
- Cards in one row have equal heights. No dashed borders and no placeholder
  words on photos. Never crop a face.
- No pop-ups unless the step asks for one.
- Mark the correct menu item active. Pages inside "More" make More active.

CONTENT
- Never invent names, prices, reviews, qualifications, policies, addresses,
  links or dates. Keep the design's placeholders and list them for me.
- Keep repeated content in data files, so it is easy to replace later.

FORMS
- Real labels, clear error messages, correct keyboard types on phones, 2
  columns on desktop and 1 on phone. Check the fields, say that sending is not
  connected yet, and never show a false success message.

HOVER (200-300ms, calm)
- Use the shared effects. Cards with a link rise 4px with a soft shadow, their
  photo zooms to 1.04 inside its frame, and arrows move 4px. Items that are not
  clickable do not move. Form fields get a #9BBBAA border.
- Only on devices with a mouse. Clear keyboard focus. No movement with reduced
  motion.

RESPONSIVE
- Check 1440, 1024, 768 and 375px. Phone page titles about 44px. Touch areas at
  least 44px. No sideways scrolling.

FINISH
- Test every link, form and control by mouse and keyboard.
- Give each page its own title and description. Run lint and the build.
- Do not change other pages. Do not commit yet.
- End with a short summary, the page addresses to check, and any missing
  content.
- Only when I write "approved": check that no .env, node_modules or file over
  10 MB is included, add only design and frontend, commit with the message at
  the end of the step file, and push to origin main. Never force push. Then
  stop. Do not start the next step.
