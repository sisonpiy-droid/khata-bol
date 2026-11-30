# Hackathon submission pack

Khata Bol (खाता बोल): a voice-first udhaar ledger and payment follow-up assistant for Indian kirana shopkeepers. Built for the Scaler × Wispr Flow India Runs on Voice Hackathon.

## Official build requirements: checklist

Submit once, by **30 Nov, 11:59 pm**. Three things are required: code on GitHub, a demo video on YouTube, and a pitch deck PDF. A live link is optional.

**1. Code on GitHub** (the organisers start your app from this code; if it does not start, the build cannot move ahead)

| Rule | Status |
|---|---|
| Public GitHub project | Done: https://github.com/sisonpiy-droid/khata-bol |
| Docker file named `docker-compose.yml` | Done (renamed from `compose.yaml`) |
| App on a port in `docker-compose.yml`, showing the app, not a default page | Done: `8787:8787`, the main screen opens at http://localhost:8787 |
| Starts and shows the main screen with no secret keys | Done: keyless parser; the home screen says "AI enhancement not configured" |
| `.env.example` with placeholder values; starts without a `.env` | Done |
| Your own code, about 300 lines or more | Done: about 5,000 lines of source and tests written during the hackathon |
| Docker itself | **Verified on a clean Linux machine with Docker (GitHub Actions).** The CI job does what an examiner does: fresh checkout, no `.env`, no keys, `docker compose up --build`, waits for port 8787, checks the home page is Khata Bol, then runs the 12-step smoke test against the container. It passes, and it re-runs on every push. See the badge on the README |

**2. Demo video on YouTube** (public or unlisted, 3 minutes or less): **You.** Record from [DEMO-SCRIPT.md](DEMO-SCRIPT.md).

**3. Pitch deck as PDF.** They read the words, not the pictures, so export it with real text (do not choose "slides as pictures"). The deck covers the four required topics:

| Required topic | Deck slide |
|---|---|
| Problem and solution: who has the problem and how the product solves it | 2 (problem), 5 to 7 (solution) |
| Who it is for, and how many there could be | 3 (about 13 million kirana stores, sources in the notes) |
| What it depends on, and what happens if it gets costly or stops working | 10 |
| Launch plan: how you reach first users and grow | 13 |

Deck: export it as PDF from the deck page (the deck page is private to you, so submit the PDF, not a link). Slide 12 shows the optional dictation field (text dictated with Wispr Flow goes through the same confirmation) and says plainly that Wispr Flow's API is not integrated. If you really used Wispr Flow while building, add one plain sentence about it to that slide (see [WISPR-FLOW-WORKFLOW.md](WISPR-FLOW-WORKFLOW.md)); say nothing you did not do.

**4. Live link (optional, small bonus if it works):** https://khata-bol-umber.vercel.app. Anyone can open it with no login. Data on the hosted demo is temporary (see below). Check it works right before you submit: `npm run smoke -- https://khata-bol-umber.vercel.app`.

## One-minute path for a judge

1. Open the live link in **Chrome** and allow the microphone. (No account needed: it opens with sample data.)
2. Tap the green mic and say "Ramesh ko paanch sau rupaye udhaar diye". It reads the entry back. Say "haan".
3. Ask "Ramesh ka kitna baaki hai?", then "Aaj ka hisaab batao".
4. Say "Iski payment kal ko due hai", then open **Reminders** and **Reports**.
5. To try your own shop, tap **New account**, enter a name and shop name, and start from zero.

No microphone? The text box and the "Try saying" chips run the same pipeline.

## Claims we can make, and claims we cannot

| Safe to say | Do not say |
|---|---|
| Hindi/Hinglish and English work end to end with no API key | "Works in every Indian language" (Kannada is beta; Tamil, Telugu and Marathi need the optional AI key) |
| Nothing is saved without an explicit spoken or tapped yes; mistakes are linked reversals | "Production ready" or "secure for real merchants" (demo sessions, not authentication) |
| 111 automated tests, plus a smoke test that runs the demo story against the live site | "Real microphone accuracy is tested" (it has not been tested on a real microphone by the team) |
| Reminders and notifications while the app is open | "Notifications work when the website is closed" (no background scheduler) |
| Wispr Flow was used to dictate development prompts (only once you have the evidence) | "Khata Bol uses Wispr Flow's engine" (the official API is approval-only; not integrated) |

## Before you present (10 minutes)

- [ ] Run `npm run smoke -- https://khata-bol-umber.vercel.app`. All 12 checks should pass. It also wakes the server, so the first judge request is fast.
- [ ] Open the live link in Chrome, allow the microphone, and say one phrase end to end on the real device and network you will present on.
- [ ] Press **Reset demo data** so the sample shop is in its starting state.
- [ ] Volume up and a quiet room. The app waits a moment after it speaks before listening, but a loud room still hurts recognition.
- [ ] Use "kal" (tomorrow), not a weekday, for the reminder date. If today is that weekday the app correctly asks "today or next week?", which is a good moment to show but not for the main story.

## If something goes wrong

| Problem | What to do |
|---|---|
| Microphone blocked or mishears | Use the text box or a "Try saying" chip. Same pipeline, same confirmation step |
| Venue wifi is slow or down | Run locally: `npm install && npm run dev`, or `docker compose up`. Everything works offline except voice recognition itself (Chrome needs internet) |
| A shop you created has disappeared | The hosted demo keeps data on a temporary disk that resets when the server restarts. The app shows a notice and offers "Create shop again". For a permanent ledger use Docker or Railway ([RAILWAY.md](RAILWAY.md)) |
| Page looks out of date | Hard-refresh (Ctrl+Shift+R) |
| A judge asks about AI | AI is optional. The parser is deterministic; AI only suggests an interpretation of a sentence it could not parse, and it can never save anything on its own |

## Likely judge questions

- **Why not just let an LLM do it?** Money needs predictable behaviour. The parser is deterministic and tested; every entry is read back and confirmed; the AI is a fallback that cannot write.
- **What if the speech recogniser mishears an amount?** It reads "Ramesh ke 500 rupaye udhaar add karun?" back and waits. Large amounts get a second look, "nahi, 300" corrects it, and a wrong saved entry is undone with a linked reversal, never deleted.
- **How is it different from a notebook?** It answers "kitna baaki hai" instantly, reports the day and week, remembers promised payment dates and reminds you, and never loses an entry.
- **Why Hindi first?** Kirana owners already speak the entry aloud; typing on a small phone is the barrier.
- **What is next?** Permanent hosted database and phone-number sign-in, an always-on reminder scheduler, UPI payment links, more languages with native-speaker review.
