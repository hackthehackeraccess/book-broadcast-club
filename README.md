# Book Broadcast Club

A polished, deploy-ready static website for **Book Broadcast Club** — recorded author
interviews, magazine-style features, press release distribution and a Community Books
listing for authors, founders and entrepreneurs.

- Book Curator / host contact: **Joshua Johnson**
- Contact email: **bookbroadcastnetworkjoshua@gmail.com**
- Feature package shown on the site: **$255** (EDD electronic distribution in European
  countries, logistics, technical support and editing included; payment by PayPal or
  crypto, confirmed by email — no payment details are collected on the site)

## Files

| File | Page |
| --- | --- |
| `index.html` | Homepage: value proposition, package, pricing, how it works, FAQ |
| `interviews.html` | How recorded author interviews work |
| `magazine.html` | Magazine-style features and press release distribution |
| `community-books.html` | Community Books shelf listing |
| `founder-spotlight.html` | Founder / entrepreneur feature strand |
| `events.html` | Programme schedule: enquiry to publication |
| `about.html` | About the Club and Joshua Johnson |
| `submit.html` | Enquiry form (opens a prefilled email — no backend) |
| `styles.css` | Shared design system (navy, gold, cream editorial style) |
| `script.js` | Mobile menu, active nav state, mailto form handler |

No frameworks, no external images, no tracking. All visuals are CSS/SVG, so the site
is fast and works on any static host.

## Deploy free — Option 1: Cloudflare Pages (preferred, badge-free)

Cloudflare Pages free hosting adds **no badge, popup or branding** to the site,
which is why it is the preferred host for Book Broadcast Club. (Netlify is
deliberately not used because of its promotional badge/popup.)

1. Create a free Cloudflare account with **bookbroadcastnetworkjoshua@gmail.com**
   at <https://dash.cloudflare.com/sign-up>.
2. In the dashboard go to **Workers & Pages → Create → Pages → Upload assets**.
3. Name the project `book-broadcast-club` (this becomes the free address
   `https://book-broadcast-club.pages.dev` if the name is available).
4. Drag in all files from this folder (or a zip of them) and deploy.
5. The site goes live at `https://book-broadcast-club.pages.dev` with no host
   badge anywhere on the pages.
6. To update later: **Workers & Pages → book-broadcast-club → Create new
   deployment**, upload the changed files again.

## Deploy free — Option 2: GitHub Pages (fallback, badge-free)

1. Create a free GitHub account with **bookbroadcastnetworkjoshua@gmail.com**
   (if one does not already exist for this project).
2. Create a new public repository, e.g. `book-broadcast-club`.
3. Upload all files in this folder to the repository root.
4. In the repository: **Settings → Pages → Build and deployment → Deploy from a
   branch**, choose `main` and `/ (root)`, then save.
5. The site goes live at `https://<username>.github.io/book-broadcast-club/`.

## Free subdomain vs custom domain

- **Free subdomain** (`book-broadcast-club.pages.dev` on Cloudflare Pages, or
  `*.github.io` on GitHub Pages): costs nothing, works immediately, no host
  badge on the pages, but the address carries the host's suffix.
- **Custom domain** (e.g. `bookbroadcastclub.com`): looks more professional and
  matches the Gmail branding, but the domain itself must be bought from a registrar
  (typically about $10–15/year). Hosting can stay free: both Cloudflare Pages and
  GitHub Pages let you connect a custom domain at no extra hosting cost.
- There is no truly free custom domain; anyone offering one usually attaches ads
  or conditions. Recommendation: launch free on a subdomain, buy the domain when
  the first features are sold.

## Editing

- Text lives directly in each `.html` file — edit and re-upload/redeploy.
- Colours and fonts are CSS variables at the top of `styles.css`.
- The enquiry form builds a `mailto:` link in `script.js`; it stores nothing and
  collects no passwords or payment details.

## Honesty notes baked into the copy

- Paid features are labelled as paid, with the $255 fee published upfront.
- No invented audience numbers, testimonials, hosts or past interviews.
- No guarantee of book sales is made anywhere on the site.


## Contact form
The submit page uses FormSubmit AJAX delivery to the owner inbox. No email address is displayed on the website. The first submission triggers a one-time FormSubmit activation email to the owner inbox; click activate once, then enquiries arrive by email. FormSubmit can later provide a random alias endpoint to hide the address even in script.js.
