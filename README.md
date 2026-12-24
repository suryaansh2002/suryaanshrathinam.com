# suryaanshrathinam.com

Source of my portfolio site: [www.suryaanshrathinam.com](https://www.suryaanshrathinam.com)

Built with Next.js, TypeScript and Tailwind CSS, and hosted on Vercel. Every page is static.

## Run it

Needs Node 20 or later and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
pnpm build
```

## Change the content

| What | Where |
|---|---|
| Roles, skills, publications, education, links | `content/profile.ts` |
| Projects and their pages | `content/projects.ts` |
| Posts | `content/writing.ts` |
| Resume | `resume/resume.html` |

Pages, the sitemap and the share data are generated from these files.

The PDF resume is built from its HTML source:

```bash
pip install playwright && playwright install chromium
python resume/build.py
```

## Reuse

You're welcome to borrow from the code. Please don't reuse the text, photo or resume.
