# Albashi — the video cut

**Thesis, verbatim:** *Albashi pays your freelancers in naira, and its agent can only pay the payslip you signed.*

Target **2:30**, hard stop **2:45**. The captured rules give no length limit (internal/research/event-rules.md,
grep "video|minute"), so the margin is for platforms that trim. Judges and AskBots may see only this video, so the
Altana track's two "shown in the demo" lines must be visible on screen, not narrated:
- *At least one session key with a spend cap, contract allowlist, or expiry* → chapter 04
- *A revoke transaction and the agent being stopped* → chapter 06

Built on Warrant's film system (copied into `internal/film/`): Remotion composition, captions as the source of the
voice, a beat-gridded score, chapter band, framed browser stage with the live URL, cursor, stamp moments.

## Footage

| Source | What it is | Cost |
|---|---|---|
| `internal/video/raw/2026-11-28T12-22-53-464Z/` | **Tommy's run** (E-018): owner connected → payslip written → Sign and pay → three checks → PAID 13:23 → receipt. 53.6 s webm + 7 stills | already spent |
| `internal/video/raw/2026-11-28T12-54-16-583Z/` | **The stop** (E-019): Stop the agent → confirm → stopped → "The agent has no permission on this wallet". 50.0 s webm + 6 stills | already spent |
| New capture, read-only | proof page first screen; proof page Try → live REFUSED; desk agent panel with its log (visitor view); Tommy's receipt page; Celoscan for E-018 and the revoke | free: no wallet, eth_call only |
| Terminal | `node spike/verify.mjs`, real output, 8 PASS lines | free |

Both recordings were signed **by the owner's wallet, driven by a recording script** (D-015), not MetaMask. The two
recordings were made before the 28 Nov UI pass, so the desk looks slightly different from today's: each shot is
labelled with its recording time, and the new captures are labelled "today".

## Timeline

Narration is written one caption line per sentence. Numbers are read off the screen in that shot, never recited.

### 00 · Hook card (0:00–0:07)
Card, no UI. Large type:
> **You hold dollars. Your freelancer in Lagos needs naira.**
> **Would you give an agent the keys to your payroll?**

Voice: "You pay freelancers in Lagos. You hold dollars; they need naira. Would you hand an agent your payroll?"

### 01 · Only what you signed (0:07–0:20)
Shot: proof page first screen, 1440, framed, URL `albashi.vercel.app`. Camera settles on the thesis.
**On screen by 0:10:** the thesis caption, verbatim.
- "Albashi pays your freelancers in naira."
- "And its agent can only pay the payslip you signed."
- "Everything you'll see happened on Celo mainnet."
Label: `LIVE SITE · today`

### 02 · Write the payslip (0:20–0:40)
Shot: Tommy's run, from owner connected to payslip written. Zoom to the line: name, wallet, ₦ amount, then the floor.
- "The owner writes a payslip: who gets paid, and how much, in naira."
- "This is a real freelancer: Tommy Braz, a photographer."
- "And the lowest exchange rate the owner will accept."
Label: `RECORDED 28 NOV 13:22 WAT · real mainnet · signed by the owner's wallet in a recorded browser`

### 03 · Signed, swapped, paid (0:40–1:08)
Mechanism, once (6 s, built from the real flow, before the click):
**Owner signs → PayRun checks the signature → Textile FX: USD₮ → cNGN → paid to each line**
Then the same recording, one continuous take: cursor clicks **Sign and pay**, the three checks tick in as they did,
then the **PAID 13:23** stamp lands, zoomed. Cut to Tommy's receipt page (new capture).
- "One signature. The agent takes it from there."
- "It books the exchange on Textile, and pays from the payroll contract."
- "Paid: exactly the line the owner signed, and nothing else."
- "Tommy gets a receipt he can check himself."
Real numbers, big, re-set from the screen: **₦1,500.00 received · cost $1.04 · rate ₦1,440.36 per $1**
Label: if the confirmation wait is trimmed, `shown at N× speed` over it. The wait is not cut out.

### 04 · What the agent is allowed to do (1:08–1:24)
Shot: desk side panel, "What the agent can do", zoomed until it fills the frame (new capture, visitor view).
- "The agent works from the owner's Altana wallet, under a session key."
- "It can call one contract, the payroll, until January, inside a daily fee cap."
- "That permission lives on the owner's wallet, not with us."
On screen, highlighted row by row: **Pay: only the people and amounts the owner signed · Allowed until 21 Jan · Network fees … of 3.00 CELO today**

### 05 · Try to cheat it (1:24–1:44) — reversal one
Shot: proof page (new capture). Cursor clicks **Try to pay someone not on the payslip**. The refusal card answers in
place; **REFUSED** stamp lands hard, zoomed, minor chord in the score.
- "So let's cheat. Add a stranger to the signed payslip."
- "Refused. The signature doesn't match."
- "And a stranger can't send a payslip at all."
- "That's Celo answering, live, right now."
Label: `LIVE · a simulation against mainnet, nothing is sent`

### 06 · Stop the agent (1:44–2:14) — the moment, slow down
Shot: the stop recording. Cursor on **Stop the agent** → confirm → one transaction → panel reads
"The agent has no permission on this wallet, so it can't pay anyone." Then the agent's next call refused (the
recorded refusal, `docs/evidence/agent-tries-after-stop-…json`, set as a terminal card). Then the desk's agent log today:
stopped · its next call refused · permission given back, each with its transaction.
- "And if the owner changes their mind?"
- "One transaction. The agent's key is gone."
- "Its next call was refused, by Altana's relay."
- "Then the owner gave the permission back, and that's on the record too."
Labels: `RECORDED 28 NOV 13:54 WAT · revoke transaction on mainnet · signed by the owner's wallet` · log shot `today`

### 07 · Check it yourself (2:14–2:30)
Terminal overlay, real output: `node spike/verify.mjs` → 8 PASS lines land one by one. Cut to Celoscan: E-018, then the revoke.
- "Don't take our word for it. One read-only script checks both transactions."
- "Every payment carries Celo's attribution tag."
Label: `read-only · no wallet, no keys`

### End card (2:30–2:38)
Logo. Tagline: **Only the payslip you signed.**
Thesis verbatim beneath. `albashi.vercel.app` · `github.com/emmanuelist/albashi` · `cd spike && node verify.mjs`
One line of limits, small: *Mainnet, unaudited. One real freelancer paid so far.*

## Deliberately not in this video
- The earlier test-wallet runs (E-010, E-016) and the spike's cap refusal (E-007): proven, but they dilute the real payment
- ERC-8004 registration, x402, self-relay mechanics: in the README and submission, not the film
- cNGN cash-out to a bank: not done by a freelancer yet, so it isn't shown or implied
- Architecture beyond the one mechanism diagram; team slide; roadmap; any future promise
- MetaMask: never named, never shown (D-015)
- Funding the payroll (Add funds): real, but it's setup, not the claim

## Claims check (before recording; re-check live on the day)
| Line | Backed by | Status 28 Nov |
|---|---|---|
| Thesis | C-1 | verified |
| Real freelancer, Tommy Braz, paid exactly the signed line | C-8, E-018 | verified |
| Exchange booked on Textile, paid from the payroll contract | C-2, E-018 receipt logs | verified |
| Session key: one contract, until January, daily fee cap | STATE "Deployed" row (getKey + permissions read 13:00 UTC) | verified, re-read on the day |
| Stranger added → refused; stranger sends → refused, live | E-011, /api/try | verified, re-run on the day |
| One transaction stops the agent; next call refused by Altana's relay; given back | C-3, E-019 | verified |
| One script checks both, 8 PASS | spike/verify.mjs, 28 Nov | verified, re-run on the day |
| Every payment carries the attribution tag | C-5 (worded "every payment", not every transaction: grants/revokes via Altana's relay are untagged) | verified |
| "Mainnet, unaudited" | STATE limits | true |
| Never on screen: "audited", "secure", "production-ready", any yield, any future promise | — | — |

## Before calling it done
- Contact sheet beside Warrant's; frame at 0:10 shows the thesis; silence count; one full-res frame for crispness
- No `.env`, keys or wallet recovery screens in any frame; browser at 100%, no bookmarks bar
- Then `/benchmark judge` on the rendered film
- Upload unlisted (anyone with the link), play in a private window, put the link in README, SUBMISSION and the Loops House form
