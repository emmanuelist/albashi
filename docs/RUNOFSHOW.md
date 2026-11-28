# Albashi — live demo run-of-show

**Thesis in one line:** *Albashi pays your freelancers in naira, and its agent can only pay the payslip you signed.*

Target **~3 minutes**, then Q&A. This event is judged online, so the video (docs/VIDEO.md) is the primary demo;
this is the script for any live call (AskBots follow-up, a sponsor demo day). Every value on screen is live.

## Pre-flight
- [ ] albashi.vercel.app and /desk open, console clean (if this network hangs on Vercel's edge, use another network: CONTEXT)
- [ ] Tommy's receipt open: /receipt/0xfe750155a452f2ee358a6983165e9f5b544b59ba0c8baeb4a888f3637b0c9889/1
- [ ] Terminal in `spike/`, large font, `node verify.mjs` run once (warm)
- [ ] Celoscan tabs: E-018 run, E-019 revoke
- [ ] The beat: **REFUSED** landing after "Try to pay someone not on the payslip"
- [ ] Backup: the video, and the stills in internal/video/raw/
- [ ] A live pay or stop spends the owner wallet's funds: only with the user's OK on the day

## Cold open (0:00–0:20)
> "Agencies pay freelancers in Lagos. They hold dollars; the freelancer needs naira. Handing an agent your payroll
> wallet should be terrifying."

## Act 1 — the feel (0:20–1:20)
1. Proof page: the thesis, and the real run at the top.
   > "This is a real payment: ₦1,500 to Tommy, a photographer, exactly the line the owner signed." (read it off the screen)
2. **Click "Try to pay someone not on the payslip."** Slow down.
   > "We add a stranger to the signed payslip and ask Celo to pay it. Refused. And a stranger can't send one at all."
3. Desk: "What the agent can do", then the agent log.
   > "One contract, until January, a daily fee cap. And the owner stopped it in one transaction; its next call was refused."

## Act 2 — it's real (1:20–2:30)
```bash
cd spike && node verify.mjs     # 8 PASS: the payment and the revoke, read from Celo, no keys
```
Then open Tommy's receipt, then the run on Celoscan.
> "Read-only, from mainnet. Every payment carries Celo's attribution tag."

## Close (2:30–3:00)
> "Albashi pays your freelancers in naira, and its agent can only pay the payslip you signed."

Limits, one sentence: *mainnet, not audited, one real freelancer so far, and the refusal is a live simulation, not a mined revert.*

## If something breaks
- The site hangs → the video at the same beat; the stills
- forno slow → the pre-opened Celoscan tabs
- /api/try errors → the desk says so on screen; narrate E-011 from the proof page instead
