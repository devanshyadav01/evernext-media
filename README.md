# EverNext Media

Local MERN implementation of the EverNext Media reference. React renders the nine public pages, Vite builds the frontend, and Express serves the frontend and lead API.

## Run locally

```sh
npm ci
npm run dev
```

The development server runs at `http://127.0.0.1:5317`. To run the production build:

```sh
npm run build
npm start
```

The production server runs at `http://127.0.0.1:4317`. Set `PORT` to override either default.

## Database

Copy `.env.example` to `.env` and set `MONGODB_URI` to a MongoDB instance you control. The contact and Get Featured forms write to the `leads` collection in `MONGODB_DATABASE`. With no database configured, the site and form validation remain available and the submission reports that storage is unavailable.

The public reference preview supplied empty client, story, and publication catalogs. The implementation reproduces those states.

## Deploy on Vercel

Import the repository as a Vite project. The routing configuration serves direct requests to each public page, and the Node functions use the same lead handlers as the local Express server.

Set `MONGODB_URI` on Vercel for the environments that should accept form submissions. `MONGODB_DATABASE` can override the default database name, `evernext`.

### Receive Get Featured and Contact enquiries

Either MongoDB or email delivery can accept a lead. With MongoDB configured, leads are stored in the `leads` collection. To receive enquiries by email, add `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, and `LEAD_TO_EMAIL` to the Vercel Production environment, then redeploy. Use a verified Resend sender and set `LEAD_TO_EMAIL` to the inbox that should receive enquiries. The visitor’s email is the reply-to address. [Vercel environment variables](https://vercel.com/docs/environment-variables) · [Resend email setup](https://resend.com/docs/api-reference/emails/send-email)

If GoDaddy manages your domain's DNS, you can verify a sending subdomain such as `mail.yourdomain.com` in Resend by adding the DNS records Resend lists. To use your own website address, add the domain in Vercel and enter the DNS values for the website in GoDaddy. Your website domain and the inbox receiving enquiries are independent settings. [Resend DNS guide for GoDaddy](https://resend.com/docs/guides/dns/godaddy) · [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)

## Reference measurements

| Element | Observed values |
| --- | --- |
| Palette | Deep navy `#07112A`, navy `#0B1B3A`, gold `#C9A24A`, cream `#F6F1E4`, secondary text `#B9C3D6` |
| Typography | Clash Display at weights 500 and 600, JetBrains Mono for labels, system sans-serif for body copy |
| Hero heading | 89.6 px at 1440, 72 px at 768, 51.2 px at 390 |
| Hero image | 4:5 portrait crop with top positioning and a rounded arch |
| Header | 85 px at page top and 69 px when scrolled. The desktop menu starts at 1024 px |
| Content container | 1280 px maximum with 32 px side padding from 640 px and 20 px below |
| PR service grid | First row spans 7 and 5 of 12 desktop columns, second row uses three equal cards, final card spans the grid |

Clash Display is from [Fontshare](https://www.fontshare.com/fonts/clash-display). JetBrains Mono is distributed under the included SIL Open Font License.
