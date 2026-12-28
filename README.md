# My Company Yoga

Website for a yoga studio in Nepal.

- `frontend/`: the website (Next.js, TypeScript, Tailwind CSS)
- `backend/`: no code yet, see `backend/README.md`
- `design/`: reference screenshots, not used by the site

## Run the website

You need [bun](https://bun.sh).

```bash
cd frontend
bun install
bun run dev
```

Open http://localhost:3000. To check the code and make a production version:

```bash
bun run lint
bun run build
bun run start
```

## Where to change things

- Text, teacher names, testimonials, contact details: `frontend/src/data/`
- Colours, fonts and sizes: `frontend/src/app/globals.css`
- Photos and video: `frontend/public/`
