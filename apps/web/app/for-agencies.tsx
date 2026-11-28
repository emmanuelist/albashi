// The home page below the lock screen, for the person who would use Albashi: an agency owner who pays freelancers
// in Nigeria. Who does what, what it costs, and how to start, in payroll words. The records (every transaction, the
// live checks, the limits) live on /proof. Every sentence here has a row in docs/EVIDENCE.md (C-9) or says plainly
// that the part is not built.
import Link from 'next/link';
import { REPO_URL } from './lib/proof';

const ROLES = [
  {
    who: 'You',
    text: 'Write the payslip: each person, their amount in naira, and the lowest exchange rate you’ll take. Sign it once with your wallet. Your dollars (USD₮) sit in a payroll contract that only a payslip you signed can spend, and only you can take them out.',
  },
  {
    who: 'The agent',
    text: 'Books the exchange on Textile FX and pays every line in one transaction. It can’t add a person, change an amount or take a worse rate than yours. You can stop it in one transaction from the desk.',
  },
  {
    who: 'Your freelancer',
    text: 'Gets cNGN, a naira stablecoin, in their own wallet, and a receipt that checks the signed amount against Celo. Cashing out to a Nigerian bank: we’re confirming the route, fees and timing with our first freelancer.',
  },
];

export default function ForAgencies({ rate }: { rate: string | null }) {
  return (
    <section id="how" className="sheet" aria-labelledby="how-title">
      <h2 id="how-title" className="sheet-title">For agencies that pay freelancers in Nigeria.</h2>
      <p className="sheet-lede">
        You hold dollars; the people you pay want naira. Albashi pays them in cNGN on Celo, and its agent can only pay the
        exact payslip you signed.
      </p>

      <ol className="roles">
        {ROLES.map((r) => (
          <li key={r.who} className="role">
            <h3 className="role-who">{r.who}</h3>
            <p className="role-text">{r.text}</p>
          </li>
        ))}
      </ol>

      <h3 className="sub-title">What it costs</h3>
      <dl className="costs">
        <div>
          <dt>Exchange</dt>
          <dd>
            Textile FX’s live quote{rate ? <>, <span className="mono">{rate}</span> per $1 right now</> : ''}. Albashi adds no
            markup: the payroll contract takes no fee.
          </dd>
        </div>
        <div>
          <dt>Network fees</dt>
          <dd>
            Paid in CELO from your wallet to Altana’s relay: <span className="mono">0.667 CELO</span> for a two-person pay
            run we measured. One run pays everyone on the payslip.
          </dd>
        </div>
        <div>
          <dt>Smallest payment</dt>
          <dd>
            No minimum. Our first freelancer was paid <span className="mono">₦1,500.00</span>.
          </dd>
        </div>
      </dl>

      <div className="start">
        <Link className="cta cta-primary" href="/desk">See a real pay run</Link>
        <p className="start-note">
          Albashi runs one agency today: ours. Setting up a new agency (its wallet, the agent’s permission and its
          payroll contract) isn’t self-serve yet; it’s what we build next.{' '}
          <a href={`${REPO_URL}/issues/new?template=agency.yml`}>Ask for it on GitHub</a>.
        </p>
      </div>

      <p className="to-proof">
        Every transaction, the live checks, and what isn’t true yet: <Link href="/proof">Proof on Celo</Link>
      </p>
    </section>
  );
}
