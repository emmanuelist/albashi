# Albashi — the video cut

**Thesis, verbatim:** *Albashi pays your freelancers in naira, and its agent can only pay the payslip you signed.*
**Tagline:** *Only the payslip you signed.*

Target **2:15**, hard stop **2:30**. The captured rules give no length limit (internal/research/event-rules.md), so the
margin is for platforms that trim. Judges and AskBots may see only this film, so the Altana track's two "shown in the
demo" lines must be readable on screen, in the track's own words, not narrated:
- *Session key with a spend cap, contract allowlist, or expiry* → chapter 03, boxed **ALLOWLIST · EXPIRY · CAP**
- *A revoke transaction and the agent being stopped* → chapter 05, the revoke on Celoscan inside the stop chapter

Bar: Warrant (2:19, judged 7/10 cold on 28 Nov). Its weak spots, which this film must not repeat: an 18 s static jargon
hook, signing sheets of unreadable small text, a refusal that is only a tooltip, a run of near-identical modals, and an
ending on a half-empty terminal plus three near-identical end cards. Its strengths, which this film keeps: the live URL
in the frame from the first seconds, captions highlighted word by word, a chapter band and progress bar, real failures
with links. The cold judge's review of this script (6/10 as first written) is folded in below.

Built on Warrant's film system (copied into `internal/film/`): Remotion, captions as the source of the voice
(ElevenLabs, key in `internal/film/.env`), a score on a beat grid, framed browser stage, cursor, stamp moments.

## Footage rules
- **One design.** Everything is shot on today's pages (the desk, the receipt, the proof page). The 28 Nov recordings
  were made before the UI pass. Only one moment in them can't be re-shot honestly: the checks ticking in while
  the transaction confirms. Two options (the user's choice, see "Open decision"):
  - **A, free:** cut from Sign and pay to the run as Celo recorded it, labelled `AS RECORDED ON CELO · 28 NOV 13:23`.
  - **B, about $1.10 USD₮ plus relay fees:** a second real ₦1,500 to Tommy, shot live on today's desk, with
    the stop, the refusal and the re-grant as one split-screen take.
- **No idle frames.** Never show the "Test payee A/B" history from 22 Nov. Every shot starts on its first action.
- **Real output only.** Each terminal is a real run, captured with timing, never re-typed. Each number is the one
  in that frame.
- **Labels: six words or fewer**, upper case, top-left of the stage.
- **Never on screen:** `.env`, keys, recovery screens. Browser at 100%, no bookmarks bar.

## Timeline

### 01 · Paid (0:00–0:12): open on the money
- **0:00:** PAID 13:23 lands on Tommy's line, zoomed.
- **0:03:** pull back to the line: Tommy Braz (photography), ₦1,500.00.
- **0:06:** cut to his receipt.
- **The thesis is on screen by 0:08.**

Lines:
- "This is a real payment: ₦1,500 to a photographer in Lagos."
- "No one clicked send. An agent paid him."
- "And that agent can only pay the payslip you signed."

Label: `CELO MAINNET · 28 NOV`

### 02 · The payslip (0:12–0:40)
- Today's desk with the owner connected. The cursor writes the line: name, wallet, ₦1500.
- **Zoom to the floor:** "Lowest exchange rate you accept ₦1,426.15".
- The cursor clicks **Sign and pay**. One mechanism strip, 4 s, built from the real flow:
  **Owner signs → PayRun checks the signature → Textile FX: USD₮ → cNGN → paid to the line**.
- Then the outcome: option A or B (see "Footage rules").
- **Big numbers, re-set from the receipt:** **floor ₦1,426.15 → paid at ₦1,440.57**.
  This frame shows the floor working and the exchange booked.
- **Receiving side, 5 s:** Celoscan for E-018, with USD₮ out and cNGN into `0xFF81…8D79`. Zoom on "Exchange booked:
  $1.04 buys ₦1,500.00 (Textile FX)".

Lines:
- "The owner writes the payslip: who, how much in naira, and the lowest rate they'll take."
- "One signature."
- "The agent books the exchange on Textile, and the contract pays exactly that line."
- "₦1,500, about a dollar. Small, real, mainnet."

Labels: `TODAY'S DESK` · option A `AS RECORDED ON CELO · 28 NOV 13:23` · `CELOSCAN`

### 03 · The key (0:40–1:00)
- **Real terminal output:** a read-only script reads the agent's session key from the owner's Altana wallet. It
  shows the target PayRun `0xfa8d…59Af`, `run` only, the expiry 21 Jan 2027, and the 3 CELO/day fee cap.
- Each part gets a box with the track's word: **ALLOWLIST**, **EXPIRY**, **CAP**.
- Then the desk's "What the agent can do" panel, zoomed.

Lines:
- "The agent works from the owner's Altana wallet, under a session key."
- "It can call one function on one contract."
- "It ends in January, and it has a daily fee cap."
- "Anything else, the wallet refuses."

Label: `READ FROM CELO · TODAY`

### 04 · Cheat it (1:00–1:12)
- Proof page. The cursor clicks **Try to pay someone not on the payslip**.
- **REFUSED** lands, zoomed, on a minor chord, with today's time in the frame.

Lines:
- "Add a stranger to the signed payslip?"
- "Refused. Celo, live, right now."

Label: `LIVE · NOTHING SENT`

### 05 · Stop it (1:12–1:50): the moment, slow down
1. The cursor clicks **Stop the agent**, then confirm.
2. **Celoscan:** the revoke transaction, Success, from the owner's wallet, 13:54. A **REVOKED** stamp lands.
3. **Real terminal output:** the agent tries again, and Altana's relay refuses it. This is the recorded refusal
   `docs/evidence/agent-tries-after-stop-…json`, replayed from its log with a label, or captured live under option B.
4. The desk: "The agent has no permission on this wallet". Sign and pay can no longer pay.
5. The agent log today: stopped · next call refused · permission given back, each with its transaction.

Under option B, steps 1–3 and the re-grant are one split-screen take: the desk on the left, the agent's terminal on
the right.

Lines:
- "Change your mind?"
- "One transaction. The agent's key is gone."
- "Its next call: refused."
- "Give it back, and that's on the record too."

Labels: `REVOKE · CELO MAINNET` · option A step 3 `RECORDED 28 NOV · RELAY LOG`

### 06 · Check it (1:50–2:08)
- **Full-size terminal:** `cd spike && node verify.mjs`. The 8 PASS lines land one at a time and fill the frame.
- Cut back to the receipt.

Lines:
- "Don't trust us. One read-only script checks the payment and the stop."
- "Every payment carries Celo's attribution tag."

Label: `READ-ONLY · NO KEYS`

### End card (2:08–2:13): one card
- Logo, and **Only the payslip you signed.**
- The thesis, verbatim.
- `albashi.vercel.app` · `github.com/emmanuelist/albashi`
- Small: *Celo mainnet · unaudited · one real freelancer so far*

## Open decision (the user's)
**Option A or B** for the confirmation moment. If B, the user sends about $1.10 USD₮ to the owner wallet. Relay fees
come from the CELO already there: about 0.7 CELO for the run (from the desk's own quote) and about 0.014 CELO for the
revoke. The re-grant's fee hasn't been checked.

## Deliberately not in this video
- The earlier test-wallet runs (E-010, E-016) and the spike's cap refusal (E-007)
- ERC-8004, x402 and the self-relay mechanics: they belong in the README and submission
- Cash-out to a bank: not done by a freelancer yet, so it is neither shown nor implied
- Funding the payroll, the team, the roadmap, any future promise
- MetaMask: never named, never shown (D-015). Recorded runs are signed by the owner's wallet in a recorded browser
- The 28 Nov "wallet still lists the agent's key" message (a fixed display bug). Under option A, that stretch is cut, with the label `10 S CUT`

## Claims check (re-check live on recording day)
| Line | Backed by | Status 28 Nov |
|---|---|---|
| Thesis | C-1 | verified |
| ₦1,500 to a photographer in Lagos; an agent paid him | C-8, E-018 | verified |
| Floor ₦1,426.15, paid at ₦1,440.57; Textile FX; cNGN in | E-018 receipt and logs | verified |
| Session key: one function on one contract, until January, a daily fee cap | STATE "Deployed" row; the chapter 03 read script must print it from chain | re-read on the day |
| Stranger added → refused, live | E-011, /api/try | re-run on the day |
| One transaction revokes; next call refused by the relay; given back | C-3, E-019 | verified |
| verify.mjs: 8 PASS | spike/verify.mjs | re-run on the day |
| Every payment carries the tag | C-5 (payments only; relay grants and revokes are untagged) | verified |
| Never: "audited", "secure", "production-ready", yield, future promises | — | — |

## Before calling it done
- **Contact sheet beside Warrant's.** No two neighbouring tiles look alike, and no tile is mostly small text.
- **Single frames:** the frame at 0:08 shows the thesis; one full-resolution frame is crisp.
- **Audio:** no silence count above Warrant's.
- **Cold judge:** `/benchmark judge` on the render. It must score above Warrant's 7.
- **Upload:** unlisted, play it in a private window, then put the link in the README, SUBMISSION and the Loops House form.
