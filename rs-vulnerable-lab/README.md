# RS Vulnerable Lab

Safe intentionally vulnerable website for scanner QA. It contains harmless test indicators only. Do not enter real data.

## Deploy to Vercel

```bash
npm install -g vercel
git clone <your-repo-url>
cd rs-vulnerable-lab
vercel --prod
```

## Deploy to GitHub Pages

GitHub Pages will serve only the `public/` static files. API routes and custom headers from `vercel.json` will not work there.

## What this lab covers

- `attack_surface`: exposed `/admin`, `/backup`, `/.git/config`, `/server-status`, `/phpinfo.php`
- `sensitive_panels_discovery`: `/admin`, `/wp-admin`, `/administrator`, `/debug`, `/login.html`
- `testing_environment`: `/dev`, `/staging`, `/test`, plus fake debug and staging exports
- `haveibeenpwned`: fake leaked emails and passwords on homepage
- `subdomains`: visible fake subdomain strings such as `staging-api.demo-corp.test`
- `code_review`: fake API keys, old libraries, exposed config, old tech versions
- `code_review`: exposed `/source/app.js.map`, `/package-lock.json`, `/composer.lock`
- `web_exposure`: backup/config/customer export exposure
- `data_leakage`: fake confidential files under `/confidential`, `/config/.env`, `/source/app.js.map`
- `safe_search`: public leak/fraud/ransomware keywords for indexing tests
- `net_intel`: partner, vendor, CDN, onion-like, IP/recon-like text indicators
- `userlook`: fake emails and usernames
- `sslfing`, `ssl_intel`, `badtls_check`: header/version hints only; real TLS misconfig needs custom server, not Vercel
- `site_information`: meta generator, exposed technology strings
- `msrecon`: fake Microsoft-style identity/email indicators
- `hyas_insight`: fake infrastructure/domain indicators
- `security_text`: expired/misconfigured `/.well-known/security.txt`
- `mx_backup`, `dmarc_spf`, `dns_security`, `dns_fingerprint`, `rdap_scan`: configure DNS records below
- `port_scanner`: Vercel will only expose HTTP/HTTPS; use a VPS/Docker if you need open ports
- `darkisw`, `lockbitdb`, `ransomware`: harmless keywords only
- `fraud_detection`: typo domains and fake fraud campaign text
- `built_technology_scanner`: jQuery 1.12.4, WordPress/PHP/Apache version hints
- `built_technology_scanner`: old library files under `/vendor`, fake RevSlider plugin readme, exposed lockfiles
- `service_domain`, `partner_recon`: partner/vendor domain text
- `image_exif_scan`: `public/assets/exif-test.txt`
- `image_exif_scan`: `public/uploads/office-photo-with-exif.jpg` contains EXIF-like GPS and camera strings
- `duplicate_cookie`: weak duplicate-ish cookies via `Set-Cookie`
- `waf`: intentionally no WAF markers
- `cpdos_scan`: missing cache/security headers; true CPDoS requires proxy/CDN test setup
- `sensitive_panels_discovery`: `/admin`, `/login.html`
- `sh_service`, `hdsn_service`, `pfsscan`, `tabnab`, `subrescan`, `loginfit`, `torexit`: harmless page strings and endpoints that give your scanner material to classify

## Optional DNS records for deeper scanner checks

Use a test domain only.

```txt
A @ 76.76.21.21
CNAME www cname.vercel-dns.com
TXT @ "v=spf1 include:_spf.google.com ~all"
TXT _dmarc "v=DMARC1; p=none; rua=mailto:dmarc@your-test-domain.example"
MX @ 10 mail1.your-test-domain.example
MX @ 20 mail2.your-test-domain.example
CNAME staging-api your-vercel-app.vercel.app
CNAME admin your-vercel-app.vercel.app
CNAME dev your-vercel-app.vercel.app
```

For intentionally bad DNS tests, use only your own lab domain and remove/alter SPF, DMARC, or MX records temporarily.

## Important limitation

A Vercel/GitHub static deployment cannot safely or accurately simulate real malware hosting, real credential breaches, TOR exit nodes, ransomware infrastructure, vulnerable TLS ciphers, arbitrary open ports, or RDAP ownership issues. Those should be tested with controlled mock indicators or a private VPS lab.
