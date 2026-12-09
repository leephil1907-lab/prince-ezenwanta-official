# Email setup — Gmail SMTP

The site sends two kinds of mail from `princeudorjiezenwata@gmail.com`:

| Mail | Goes to | When |
|---|---|---|
| Enquiry notification | the band (`MAIL_TO`) | a booking, fans-club or partnership form is submitted |
| Acknowledgement | the visitor | same moment, so they know it arrived |

Both are optional. With no SMTP credentials the site behaves normally: the
enquiry is still validated, rate-limited and written to the Render log, and the
visitor still sees the success message. Mail is an add-on, never a dependency.

---

## 1. Create the App Password

Gmail will not accept the account password over SMTP. You need a **Google App
Password**:

1. Go to <https://myaccount.google.com/security> and turn on **2-Step
   Verification**. App Passwords are unavailable without it.
2. Go to <https://myaccount.google.com/apppasswords>.
3. Name it `Website` and create it.
4. Google shows a 16-character code like `abcd efgh ijkl mnop`. Copy it and
   remove the spaces: `abcdefghijklmnop`.

If the App Passwords page says the setting is unavailable, the account is a
Workspace account and an administrator has disabled it — a personal Gmail
account does not have this restriction.

---

## 2. Set the variables on Render

Render dashboard → **prince-ezenwanta-official** → **Environment**:

| Key | Value |
|---|---|
| `SMTP_USER` | `princeudorjiezenwata@gmail.com` |
| `SMTP_PASS` | the 16-character app password |
| `MAIL_TO` | `princeudorjiezenwata@gmail.com` (or a comma-separated list) |
| `MAIL_FROM` | leave empty — it falls back to `SMTP_USER` |
| `SMTP_HOST` | `smtp.gmail.com` (already in the blueprint) |
| `SMTP_PORT` | `587` (already in the blueprint) |
| `SMTP_SECURE` | `false` for 587, `true` for 465 |

`SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` and `MAIL_TO` are marked `sync: false`
in `render.yaml`, so they are never committed and are filled in once by hand.

Save, then let Render redeploy — environment changes only apply to a new release.

---

## 3. Test it

From the Render **Shell** tab for the service:

```bash
npm run mail:test -- --check   # authenticate only, sends nothing
npm run mail:test              # authenticate and send a test message
```

From your own machine, with the values in `.env`:

```bash
cp .env.example .env      # then fill in SMTP_PASS
npm run mail:test
```

A healthy run looks like:

```
  host      smtp.gmail.com:587 (STARTTLS)
  user      princeudorjiezenwata@gmail.com
  ✓ authenticated and the connection is healthy
  ✓ test message accepted by Gmail (<...@mail.gmail.com>)
```

The endpoint `/api/health` also reports the mail state, so you can confirm the
config is live without sending anything:

```json
{ "ok": true, "mail": { "enabled": true, "host": "smtp.gmail.com", "recipients": 1 } }
```

---

## 4. Deliverability, and the verified checkmark

Be clear about what is and is not possible here.

**What works.** A Gmail account sending through Gmail's own SMTP servers is
already authenticated: Google signs the mail with DKIM for `gmail.com` and the
envelope passes SPF because the message really does leave Google's
infrastructure. Inbox placement is good and the *"via gmail.com"* line Gmail
sometimes shows is normal for this setup.

**What does not work.** The blue verified checkmark next to the sender name in
Gmail, Apple Mail and Outlook is **BIMI**, and BIMI requires all of:

1. a **domain you control** — `gmail.com` is not yours;
2. a **DMARC policy** at `p=quarantine` or `p=reject`;
3. a **logo in SVG Tiny PS format**, published to that domain;
4. for Gmail and Apple, a **Verified Mark Certificate** from DigiCert or
   Entrust — a paid, annually renewed certificate tied to a registered
   trademark.

So no configuration can add the badge to a `@gmail.com` address. Gmail will
never display a BIMI mark for its own domain.

### The upgrade path, when you want the badge

1. Register a domain, for example `udorjiachuka.com`.
2. Point the site at it (Render → **Settings → Custom Domains**), and set
   `NEXT_PUBLIC_SITE_URL` to it.
3. Send through a provider that lets you authenticate that domain — Google
   Workspace on the domain, or any transactional provider (Resend, Postmark,
   SendGrid). The `lib/mail.ts` config is standard SMTP, so it moves over by
   changing the host, port and credentials — no code change.
4. Publish SPF, DKIM and a DMARC record at `p=reject`.
5. Publish a BIMI record and host the SVG logo at the DNS name it names.
6. Buy a VMC and publish its URL in the BIMI record.

Until step 6 is done, mail is authenticated and delivers normally — it simply
has no badge. That is the honest position: everything up to the badge is
free, and the badge itself is a trademark-verified certificate, not a switch.

---

## Troubleshooting

| Symptom | Cause |
|---|---|
| `Invalid login: 535-5.7.8` | using the account password, or 2-Step Verification is off |
| `Protocol error` on connect | port 587 blocked — switch to `SMTP_PORT=465`, `SMTP_SECURE=true` |
| Mail arrives in spam | the sender display name differs wildly from the address; check `MAIL_FROM_NAME` |
| Nothing arrives and the log says `notifications are off` | `SMTP_USER` / `SMTP_PASS` not set on the running release |
| Notification arrives but no acknowledgement | the visitor's address equalled `MAIL_TO`, which is skipped deliberately to avoid a loop |
