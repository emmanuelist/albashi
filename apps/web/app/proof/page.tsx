// The record behind the home page: how a pay run works step by step with each step's mainnet transactions, the
// latest real pay run checked live against Celo, every proof with its time, and the limits.
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import AlbashiMark from '../mark';
import Sections from '../sections';
import './proof.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Proof on Celo · Albashi',
  description: 'Every Albashi transaction on Celo mainnet, the latest pay run checked live, and what isn’t true yet.',
  alternates: { canonical: '/proof' },
};

export default function ProofPage() {
  return (
    <main className="proof-page">
      <header className="dk-top">
        <Link href="/" className="dk-brand" aria-label="Albashi home">
          <AlbashiMark className="dk-mark" />
          <span className="dk-word">ALBASHI</span>
        </Link>
        <nav className="dk-tabs" aria-label="Albashi">
          <Link href="/desk">Desk</Link>
          <Link href="/proof" aria-current="page">Proof on Celo</Link>
        </nav>
      </header>
      <div className="sheet proof-head">
        <h1 className="sheet-title">Proof on Celo.</h1>
        <p className="sheet-lede">
          Albashi pays your freelancers in naira, and its agent can only pay the payslip you signed. Here is each claim with
          the transaction that proves it. Read it here, or run the checks yourself with no wallet and no keys.
        </p>
      </div>
      <Suspense fallback={<p className="sheet sheet-lede">Reading Celo…</p>}>
        <Sections />
      </Suspense>
    </main>
  );
}
