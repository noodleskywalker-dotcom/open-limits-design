# Domain migration: openlimitsdesign.com from WordPress to Vercel

Status: PREPARED, NOT EXECUTED. Changing production DNS needs the owner's separate approval.

## What is ready (verified 2026-11-28)

| Item | State |
|---|---|
| Vercel project | `open-limits-design` (team `openlimits`) |
| Preview with redirects + SEO | `https://open-limits-design-nkzslv2fz-openlimits.vercel.app` (protected; commit `1933ef7`) |
| 16 WordPress redirects | 16/16 return 308 to the right page |
| robots.txt / sitemap.xml | 200; sitemap lists 24 URLs on `https://openlimitsdesign.com` |
| Canonical / Open Graph | Canonical on every public page; `/admin` is noindex |
| Security headers | HSTS, nosniff, X-Frame-Options SAMEORIGIN, Referrer-Policy, Permissions-Policy |
| Domains attached in Vercel | `openlimitsdesign.com` and `www.openlimitsdesign.com` (traffic unaffected until DNS changes) |
| Production | Unchanged: `open-limits-design-mij0rjfca` (2026-11-23, commit d06698a) |

## Current DNS (public view, 2026-11-28)

Nameservers: `sierra.ns.cloudflare.com`, `braden.ns.cloudflare.com`. The zone is in the company Cloudflare
account, not `noodleskywalker@gmail.com`.

| Name | Type | Public answer | Note |
|---|---|---|---|
| `@` | A/AAAA | Cloudflare proxy (104.21.80.63, 172.67.174.187) | proxied to the WordPress host |
| `www` | A | Cloudflare proxy | 301 to the bare domain |
| `@` | MX | `0 openlimitsdesign-com.mail.protection.outlook.com` | **Microsoft 365: do not touch** |
| `@` | TXT | SPF `v=spf1 include:spf.protection.outlook.com -all` | **do not touch** |
| `autodiscover` | A (proxied) | Cloudflare proxy | wrong for M365; fix below |
| `_dmarc`, DKIM selectors | — | none | recommended later |

The real WordPress origin address is hidden behind the proxy. **Step 0 captures it for rollback.**

## Go-live procedure (about 15 minutes, owner approval required)

0. **Back up DNS.** Cloudflare (company account) → openlimitsdesign.com → DNS → Records → **Export**.
   Keep the file; it holds the original `@` and `www` records (WordPress origin) for rollback.
1. **Merge and promote the code.** Merge `feature/wordpress-redirects` into `main`. Then deploy production.
   This needs approval, because production deploys are gated.
2. **Change exactly two records** in Cloudflare DNS:

   | Name | Old | New | Proxy |
   |---|---|---|---|
   | `@` | A/AAAA → WordPress origin (proxied) | **CNAME** `509364968d3465b9.vercel-dns-017.com` | **DNS only** (grey cloud) |
   | `www` | A → WordPress origin (proxied) | **CNAME** `509364968d3465b9.vercel-dns-017.com` | **DNS only** |

   Delete the old `@` A/AAAA records and the old `www` A records when you add the CNAMEs. Cloudflare
   flattens the bare-domain CNAME automatically.
3. **Microsoft 365 fix (same session, safe).** Change `autodiscover` to CNAME `autodiscover.outlook.com`,
   **DNS only**. MX and SPF stay exactly as they are.
4. **Verify.**
   - `vercel domains verify openlimitsdesign.com` should be OK.
   - The SSL certificate is issued automatically, usually within minutes.
   - Then check `curl -sI https://openlimitsdesign.com/about-us`: it should return 308 to `/about`.
   - Open the homepage and the contact form.
   - Send a test email to an M365 mailbox and confirm it arrives.
5. **Search Console.** Submit `https://openlimitsdesign.com/sitemap.xml`.
6. **Vercel primary domain.** Set the bare domain as primary, and `www` to redirect to it (308).

## Rollback (under 5 minutes)

1. In Cloudflare DNS, delete the two Vercel CNAMEs (`@`, `www`).
2. Re-create the original `@` and `www` records from the Step 0 export, with **Proxied** (orange cloud) on.
3. The WordPress site serves again as soon as Cloudflare applies the change (proxied records apply almost
   immediately). M365 is unaffected either way, because MX and SPF are never touched.
4. The Vercel production deployment can stay; with no domain pointing at it, nobody reaches it.

## After go-live (recommended, separate change)

- DMARC: TXT `_dmarc` with `v=DMARC1; p=none; rua=mailto:<reports mailbox>`, then tighten to `quarantine`.
- DKIM: enable it in Microsoft 365 Defender, then add the two `selector1/2._domainkey` CNAMEs it shows.
- Keep WordPress hosting for 30 days as a fallback, then cancel it.
