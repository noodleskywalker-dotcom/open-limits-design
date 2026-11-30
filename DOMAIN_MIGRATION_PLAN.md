# openlimitsdesign.com: move from GoDaddy WordPress to the Vercel site

**Status:** plan only. Nothing in DNS has changed. Do not run the steps below without the owner's go-ahead. Facts checked 2026-11-25.

## Why the domain still shows WordPress

`openlimitsdesign.com` and `www` are Cloudflare DNS records that point at GoDaddy Managed WordPress:
- WordPress 6.8, with Elementor, WooCommerce (0 products), Yoast and Jetpack.
- Cloudflare proxies both records, so the public DNS answers are Cloudflare addresses (104.21.80.63, 172.67.174.187).

The new site has never been attached to the domain. It is the Vercel project `open-limits-design` (team `openlimits`) and is live only at `https://open-limits-design.vercel.app`.

The WordPress contact page has no form, only a WhatsApp link. No visitor to the public domain can reach the GoHighLevel handoff. This is why GoHighLevel has 0 contacts and 0 opportunities.

## Before the move

1. **Vercel plan.** The project is on Hobby, and Hobby does not allow commercial use. Upgrade the `openlimits` team to Pro ($20 per member per month) before a business domain points at it.
   - This is a purchase. It needs the owner's approval.
2. **Terms page.** WordPress has `/terms/`; the new site has no terms page. Either publish one, or accept the temporary redirect to `/privacy` listed below.
3. **Redirects.** Add these as permanent (308) redirects in `next.config.mjs`, deploy a preview and test every path:

   | Old WordPress path | New path |
   |---|---|
   | `/our-services/`, `/our-services/interior-design/`, `/our-services/architecture/`, `/our-services/construction/` | `/services` |
   | `/about-us/` | `/about` |
   | `/portfolio/` | `/projects` |
   | `/contact-us/` | `/contact` |
   | `/privacy/` | `/privacy` |
   | `/terms/` | `/privacy` (until a terms page exists) |
   | `/shop/`, `/my-cart/`, `/checkout/`, `/my-account/` | `/furniture` |
   | `/blog/`, `/blog-2/`, `/blog-post-title/` | `/` |

4. **Production settings.**
   - Set the site URL environment variable to `https://openlimitsdesign.com`, check that the sitemap and canonical tags use it, and redeploy.
   - In the website's Supabase project (`lwwfoqsutxwzgirsarig`), Auth → URL configuration: add `https://openlimitsdesign.com` and `https://www.openlimitsdesign.com` as the Site URL and redirect URLs, so admin sign-in keeps working.
5. **Content.** Export anything wanted from WordPress, then keep WordPress running for 30 days after the move. No WordPress content is deleted.
6. **Prepare in Cloudflare.** One day before the move, open the DNS tab and write down the current `@` and `www` records exactly (type, target, proxy status). That is the rollback.

## The move (about 15 minutes; quiet hours, Qatar time)

1. **Add the domains in Vercel.**
   ```
   npx -y vercel@66.6.0 domains add openlimitsdesign.com open-limits-design --scope openlimits
   npx -y vercel@66.6.0 domains add www.openlimitsdesign.com open-limits-design --scope openlimits
   ```
   Then open Vercel → Project → Settings → Domains. It shows the exact records it wants: normally an `A` record `@ → 76.76.21.21` and a `CNAME` record `www → cname.vercel-dns.com`, and sometimes a TXT record to verify ownership. Use the values Vercel shows.
2. **Cloudflare → DNS.**
   - Edit the `@` record to Vercel's value.
   - Edit the `www` record to Vercel's value.
   - Set both to **DNS only** (grey cloud), so Vercel can issue the certificate.
   - Delete any `AAAA` record on `@` or `www` that points at the old host.
3. **Leave email alone.** Do not touch these records:
   - `MX` → `openlimitsdesign-com.mail.protection.outlook.com`
   - the SPF `TXT` record
   - `autodiscover` and any `selector1` / `selector2` DKIM records
   - any `_dmarc` record
4. **Wait for Vercel.** Within a few minutes, Vercel → Domains shows both domains as "Valid Configuration" with a certificate.
5. **Smoke test.**
   - `/` loads.
   - Every old path in the table redirects.
   - `/contact` submits a test enquiry from a `+test@example.com` address, and it reaches GoHighLevel under the website lead source with the topic.
   - Email to `@openlimitsdesign.com` still arrives.
6. **Search engines.** In Google Search Console, verify the domain property and submit `https://openlimitsdesign.com/sitemap.xml`.

## Rollback

In Cloudflare, put the two records saved in "Prepare in Cloudflare" back, with the same proxy status. WordPress is still running, so it serves again within minutes. Email is unaffected either way.

## After 30 days

- Cancel the GoDaddy Managed WordPress plan only after the owner confirms nothing more is needed from it.
- Keep the domain registration and Cloudflare as they are.
