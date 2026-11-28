# Albashi — the video cut (as built, 28 Nov)

**Thesis, verbatim:** *Albashi pays your freelancers in naira, and its agent can only pay the payslip you signed.*
**Tagline:** *Only the payslip you signed.*

**2:15**, 1080p, 8 chapters, music by Higgsfield (Sonilo Music) under the voice. No length limit appears in the captured rules (internal/research/event-rules.md). Judges and
AskBots may see only this film, so Altana's two "shown in the demo" lines are on screen in the track's own words:

- **Session key with a cap, allowlist or expiry:** chapter 04, `spike/session.mjs` read from Celo, with EXPIRY, ALLOWLIST and CAP boxed.
- **A revoke transaction and the agent being stopped:** chapter 06. It shows the revoke on the desk, then on Blockscout, then the agent's next call refused, live.

Every frame is the deployed site, Celo's Blockscout explorer, or a real terminal. Every transaction was sent on mainnet
on 28 Nov (E-020, E-021). The owner's wallet signs through a scripted browser. The film labels this "THE OWNER'S
WALLET SIGNS · AUTOMATED TAKE" and never names MetaMask (D-015).

Source: `internal/film/` (gitignored), built on Warrant's film system.

| Step | Command |
|---|---|
| Shoot | `node scripts/shoot.mjs [--only pay,cheat,stop,explorer,terms] [--dry]` |
| Voice | `npx tsx scripts/voice.ts` (ElevenLabs, key in `internal/film/.env`) |
| Align | `npx tsx scripts/align.ts` |
| Render | `npx tsx scripts/render.ts` |
| Score | `npx tsx scripts/score.ts` |
| Master | `bash scripts/film-master.sh` → `film/albashi-master.mp4` |

## Chapters

| # | Title | Footage | Lines (captions = voice) |
|---|---|---|---|
| 01 | Paid | Tommy's receipt, PAID 19:25, ₦1,500.00 | This is a real payment: ₦1,500 to a photographer in Lagos. · His agency signed one payslip, and an agent paid him. · That agent can only pay the payslip you signed. |
| 02 | Write the payslip | today's desk: typing the line, the floor ₦1,426.84, Sign and pay, the checks tick, PAID; figures set large (floor ₦1,426.84 · rate ₦1,441.25 · paid ₦1,500.00) | The owner writes the payslip… · Then the lowest exchange rate they will accept. · One signature, and the agent takes it from there. · It books the exchange on Textile, and the payroll contract pays exactly that line. |
| 03 | On Celo | Blockscout, E-020: USD₮ 1.040557 to Textile's maker, 1,500 cNGN to `0xFF81…8D79`, relay fee 0.5705 CELO ($0.03) | Anyone can open it on Celo: dollars out, naira in, then to his wallet. · It cost $1.04, plus Altana's relay fee: 0.57 CELO, about three cents. |
| 04 | The key | `node session.mjs --block 83,989,685` (right after the payment): expiry 21 Jan 2027, allowlist PayRun `run` + Altana's Orchestrator (any call, relay fees), 3.00 CELO a day, 0.57 spent | …under a session key. · This is that key, read from Celo right after the payment. · It may call one function: the payroll contract's run. · Its only other entry is Altana's relay, collecting its fee. · It expires in January, with a cap of 3 CELO a day. |
| 05 | Cheat it | home page, Try to pay someone not on the payslip → DEBIT REFUSED, NOTSIGNED, NO MONEY MOVED; REFUSED stamp | So, add a stranger to the signed payslip? · Refused, before anything moves. · That is Celo answering, live. |
| 06 | Stop it | desk Stop the agent → confirm (fee shown) → click → "Stopped at 19:27 … checked on Celo" held (REVOKED stamp) → agent-tries terminal: "key hash … is unknown" (REFUSED) → `session.mjs --block` before (83,989,685: the key) and at the stop's block (83,989,686: KeyDoesNotExist) → renew-session terminal → permission back | And if the owner changes their mind? · One transaction, and the agent's key is gone. · It tries its usual call, and the wallet no longer knows it. · Read the wallet before and after: the key, then nothing. · Then the owner gives it back, with the same limits. |
| 07 | Check it | `node verify.mjs`: 8 PASS on the filmed payment and stop (E-020, E-021), in plain words | Don't take our word for it. · One script checks this payment and this stop, straight from Celo, with no keys. · And every payment carries Celo's attribution tag. |
| 08 | End card | mark, tagline, thesis, albashi.vercel.app · github.com/emmanuelist/albashi · `cd spike && node verify.mjs` · "Celo mainnet · unaudited · two payments to one real freelancer so far" | the thesis, read |

## Deliberately not in this video
- The test-wallet runs (E-010, E-016) and the spike's cap refusal (E-007)
- ERC-8004, x402, self-relay mechanics (README and submission)
- Cash-out to a bank: not done by a freelancer yet, so neither shown nor implied
- Funding the payroll (done off camera on the desk), the agent gas top-up, the team, the roadmap, any future promise
- MetaMask
- The explorer's sponsored slot: ad requests blocked and the empty row hidden, as an ad blocker does; transaction data untouched

## Claims check (28 Nov, against the take)
| Line | Backed by |
|---|---|
| Thesis | C-1 |
| ₦1,500 to a photographer in Lagos; an agent paid him | E-020 (and E-018) |
| Floor ₦1,426.84, rate ₦1,441.25, $1.04; Altana's relay fee 0.57 CELO ≈ $0.03 (the transaction's own gas, 0.0817 CELO, is separate) | E-020 receipt page, Blockscout |
| One function on one contract, plus Altana's relay; January; 3 CELO a day | `spike/session.mjs`, block 83,990,409 (E-021) |
| Stranger added → refused, live, nothing moved | /api/try in the take (block 83,989,313); E-011 |
| One transaction revokes; the next call is refused; given back with the same limits | E-021 |
| verify.mjs 8 PASS on this payment and this stop | spike/verify.mjs (E-020, E-021) |
| Every payment carries the tag | C-5; E-020 verifyTx `altana,celo_3f5cac8c49f6` |

## Before calling it done
- Contact sheet, 0:10 frame and silence count (only the fade in and out). Cold judges: 7/10 (tie) → fixes → 7.5 vs Warrant's 7 → fee line corrected, framing and stamps fixed.
- Upload unlisted, play in a private window, then put the link in the README, SUBMISSION and the Loops House form.
