# openlimitsdesign.com go-live runbook (2026-11-30)

Status: everything is prepared except two owner-gated steps, (A) publish to `main` and (B) the Cloudflare DNS edit.
Supersedes the values in `DOMAIN_MIGRATION_PLAN.md` and `docs/DOMAIN_MIGRATION.md` where they differ.

## Verified facts (2026-11-30)

| Item | Value |
|---|---|
| Registrar | GoDaddy. Expires 2031-11-22. Full Protection plan. |
| Authoritative DNS | Cloudflare (`braden.ns.cloudflare.com`, `sierra.ns.cloudflare.com`), in the **company** Cloudflare account. Not `noodleskywalker@gmail.com`, whose account has 0 zones. |
| Old site | GoDaddy Managed WordPress (Deluxe), WordPress 6.8.13, theme architecture-designer, 11 plugins. Temporary hostnames: `203005.eu13.myftpupload.com` (160.153.0.148) and `694.c4f.myftpupload.com` (160.153.0.13). |
| WordPress backups | GoDaddy daily backup taken 30 Nov 01:33, plus an on-demand "Pre-Vercel migration" backup completed 30 Nov 19:55 (415 MB). Use Hosting → Backups to restore or download. |
| Public snapshot | `C:\Users\armaniadam\open-limits-design-wordpress-backup-20261130`: 17 page HTML files, sitemap URL list, and `seo-metadata.tsv` (old titles). |
| Old analytics | Google tag `GT-PBCTZP22` (Site Kit) on WordPress. **Not** carried over, because the approved privacy notice says the site uses no analytics cookies. Adding it needs a privacy-notice change first. |
| Email | Microsoft 365. MX `0 openlimitsdesign-com.mail.protection.outlook.com`; SPF `v=spf1 include:spf.protection.outlook.com -all`. No DKIM, no DMARC, and no public `autodiscover` answer. **Do not touch any of these.** |
| Vercel | Team `openlimits` (Pro), project `open-limits-design` (`prj_rwis2y3qeKCEuMZsT4T5H0sJTIqc`). Git repo `noodleskywalker-dotcom/open-limits-design`, production branch `main`. |
| Domains in Vercel | `openlimitsdesign.com` is verified. `www.openlimitsdesign.com` is verified and redirects **308 → openlimitsdesign.com** (set 2026-11-30). Both show "misconfigured" until DNS changes. |
| Current production | `open-limits-design-mij0rjfca` (topic feed). This is the rollback target for code. |
| Release candidate | Branch `release/domain-go-live` @ `56dce6a` (main + topic feed + redirects + SEO/share metadata). Prod-env build `open-limits-design-7vrhkjfxe`, **not promoted**, all checks pass. |

## (A) Publish the code (owner go-ahead needed)

`main` (`ac9b68e`) is an ancestor of the release branch, so this is a plain fast-forward:

```
git -C ~/open-limits-design-release push origin release/domain-go-live:main
```

Vercel builds `main` from Git and promotes it to production automatically. Afterwards, check that the new production deployment's commit is `56dce6a` or later.

Alternative without Git: promote the already-tested build with `vercel promote open-limits-design-7vrhkjfxe-openlimits.vercel.app --scope openlimits`. The next push to `main` then still has to include this branch.

## (B) DNS in Cloudflare (company account)

1. **Export first.** Go to DNS → Records → Import and Export → Export, and keep the file. It is the exact rollback copy of the WordPress `@` and `www` records.
2. Edit **only** the website records:

   | Name | New record | Proxy |
   |---|---|---|
   | `@` | `A 216.150.1.1` and `A 216.150.16.1` (or CNAME `509364968d3465b9.vercel-dns-017.com`; Cloudflare flattens it) | **DNS only** (grey cloud) |
   | `www` | `CNAME 509364968d3465b9.vercel-dns-017.com` | **DNS only** |

   Remove the old `@`/`www` A and AAAA records that point at WordPress. Leave MX, TXT/SPF and every other record unchanged.
3. Vercel issues the certificate automatically within minutes. `vercel domains inspect openlimitsdesign.com --scope openlimits` should show it as configured.

## Post-switch checks

- `curl -sI https://openlimitsdesign.com` returns `server: Vercel`.
- `https://www.openlimitsdesign.com` returns 308 to the apex.
- `/about-us/`, `/contact-us/`, `/our-services/` and the other old URLs reach the new pages.
- Share preview: check https://developers.facebook.com/tools/debug/ and press "Scrape again". WhatsApp caches previews per link for a while.
- MX/SPF still return the same values.
- Send a test email to an M365 mailbox.
- Submit one real enquiry on `/contact` and check that it appears in admin → enquiries and in GoHighLevel.
- Google Search Console: submit `https://openlimitsdesign.com/sitemap.xml`.

## Rollback

- **Website (DNS):** in Cloudflare, delete the Vercel `@`/`www` records and re-create the exported WordPress records with **Proxied** on. WordPress is untouched and serves again within minutes. Email is never affected.
- **Code:** in Vercel → Deployments, promote `open-limits-design-mij0rjfca` (previous production), or use `vercel rollback`.
- **WordPress content:** restore from GoDaddy Hosting → Backups ("Pre-Vercel migration", 30 Nov 2026).

Keep the GoDaddy hosting active for at least 30 days. Do not cancel anything, transfer the domain or change nameservers.
