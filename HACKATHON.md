# Eta — Pi Next Hackathon submission guide

**Hackathon:** Pi Next · **Final deadline:** Jan 5, 2027, 11:59 PM PST
**App:** Eta — Pi Network Innovation Hub

This file maps the Pi Next submission requirements to what is ready in this
repo and what you (the founder) still need to do in the Pi Developer Console.

## Requirements checklist

| Requirement | Status | Notes |
|---|---|---|
| English app name | ✅ | **Eta** |
| Accurate English description | ✅ | In `lib/app-config.ts` / README |
| Pi Sign-in integration | ✅ | Automatic on open inside Pi Browser (`components/pi-provider.tsx`) |
| PiNet integration | ✅ | Static export runs on PiNet; `validation-key.txt` served at root |
| Privacy Policy (required) | ✅ | `/privacy` page (bilingual) |
| Terms of Use | ✅ | `/terms` page (bilingual) |
| Working, navigable UI/UX | ✅ | Bilingual + RTL, 20+ languages, back-button safe |
| Real utility / uniqueness | ✅ | Innovation showcase + sustainability metrics + live Global Radar |
| Preview images of the interface | ✅ | See `/docs/screenshots` (home EN/AR, radar) |
| Logo per Pi trademark guidelines | ⚠️ you | `public/icon.svg` is a placeholder — supply a branded logo if desired |
| Demo video < 3 min (public link) | ⚠️ you | Record a walkthrough (sign-in, discover, radar, submit) |
| Database connected (persistence) | ⚠️ pending | Needs a Supabase project (see SETUP.md). App runs on demo data until then |
| Deploy + register | ⚠️ you | Deploy `out/` to PiNet/Netlify, then register under the Hackathon tab |

## Judging criteria (Pi Next) — how Eta addresses them
- **Pi utility & ecosystem fit:** Pi-only identity, no financial transactions, a public good for the Pi community.
- **Technical completeness:** real auth, database schema + RLS + Edge Functions, static export, live external discovery.
- **UI/UX & accessibility:** dark, mobile-first, bilingual with full RTL, 20+ languages via Google Translate.
- **Uniqueness:** sustainability-metric showcase + an autonomous "Radar" that continuously surfaces global innovations in the field.
- **Retention:** follow feed, likes, personalized Following tab, founder-curated classifications.

## Mainnet Listing compliance (from the official 7 criteria)

Source: https://developers.minepi.com/docs/build-first-app/MainnetListing

| Mainnet rule | Eta status |
|---|---|
| Fully functional app, clean professional UI | ✅ polished, all controls work |
| Complete developer KYC | ⚠️ you — in the Developer Portal |
| No trademark/branding violations (no "pi" domain, not Pi's logo/colors) | ✅ name "Eta", original leaf logo, periwinkle theme (not Pi's brand) |
| Pi Authentication only (no email/third-party login) | ✅ Pi Sign-in only |
| Pi-only transactions (no fiat/other tokens) | ✅ zero financial transactions |
| Avoid redirecting users to external sites | ⚠️ the optional **Radar** links to source articles (opt-in, clearly marked “external”). Core app is fully in-app. Remove/adjust if a reviewer objects |
| Collect minimal data (no email/phone) | ✅ only Pi username + uid + content |
| Let non-Pioneers browse before auth (PiNet) | ✅ browsing works without sign-in; auth is optional/auto |

## Steps only you can do
1. **Register:** Pi Developer Web Console → Hackathon tab → register all team members (https://developers.minepi.com/).
2. **Database:** approve creating/activating the Eta Supabase project, then I apply the schema + Edge Functions (minutes).
3. **Deploy:** publish the built `out/` to your PiNet app URL.
4. **Record** the demo video and add its public link in the submission form.
5. **Submit** before the deadline.

See **SETUP.md** for exact database + deploy steps.
