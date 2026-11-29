// Read-only: checks Albashi's two decisive transactions on Celo mainnet. No wallet, no keys.
//   cd spike && npm ci && node verify.mjs
// The payment (E-020): the agent paid a real freelancer exactly the line the owner signed, tagged.
// The stop (E-021): the owner stopped the agent from the desk in one transaction (revoke of its key).
// Both are the ones in the demo film. The first pair (E-018 0xfe750155…, E-019 0x0fd2eb83…) passes the same checks.
import { createPublicClient, http, decodeEventLog, erc20Abi, formatUnits, getAddress, parseAbi } from 'viem';
import { celo } from 'viem/chains';
import { verifyTx } from '@celo/attribution-tags';

const RUN = '0x52143e47a6be6b9ac184eba046a2bbea3b7d559df7ff8083d67d0781b7cd28d1';    // E-020, 28 Nov 19:25 WAT
const REVOKE = '0x3b322ea325d027ce0bcb618952136e484d4cbeadb75b610361262636a3a945dd'; // E-021, 28 Nov 19:27 WAT
const ORCHESTRATOR = '0xaf140d0416a994aebb3fa6212b16ce6700f09751'; // Altana's (Porto) Orchestrator on Celo
const AGENT = '0x1Bce3F6267983dfAb58CED6261EF05a28E168ce8';        // the agent wallet on file (ERC-8004 agent 10095)
const OWNER = '0x0EcaaFc1Bd6f7033d6eb038d8Cbc8a55f900D4B1';        // the agency owner's Altana wallet
const PAYRUN = '0xfa8d963525d5F28427B897A0C761C744A43e59Af';       // the pay-run contract
const FREELANCER = '0xFF8175D609814fb3a9A2e0Bc10D5ac8e36f48D79';   // Tommy Braz, photographer
const CNGN = '0xF6829D7393dAe24509eb1E52eE8e572e2E271a4f';
const CODE = 'celo_3f5cac8c49f6';
const REVOKE_SELECTOR = '0xb75c7dc6'; // revoke(bytes32) on the owner's Altana account

const pub = createPublicClient({ chain: celo, transport: http('https://forno.celo.org', { retryCount: 4 }) });
// forno sometimes answers "not found" for a mined transaction (a lagging node behind the load balancer): ask again.
const settled = async (read, tries = 6) => {
  for (let i = 1; ; i++) {
    try { return await read(); } catch (e) { if (i >= tries) throw e; await new Promise((r) => setTimeout(r, 1500 * i)); }
  }
};
const [tx, receipt, tag, rtx, rreceipt] = await Promise.all([
  settled(() => pub.getTransaction({ hash: RUN })), settled(() => pub.getTransactionReceipt({ hash: RUN })), settled(() => verifyTx({ client: pub, hash: RUN })),
  settled(() => pub.getTransaction({ hash: REVOKE })), settled(() => pub.getTransactionReceipt({ hash: REVOKE })),
]);

const toFreelancer = receipt.logs
  .filter((l) => getAddress(l.address) === getAddress(CNGN))
  .map((l) => decodeEventLog({ abi: erc20Abi, data: l.data, topics: l.topics }))
  .filter((e) => e.eventName === 'Transfer' && getAddress(e.args.from) === getAddress(PAYRUN) && getAddress(e.args.to) === getAddress(FREELANCER))
  .reduce((s, e) => s + e.args.value, 0n);

const checks = [
  ['payment  sent by Albashi\'s agent wallet', getAddress(tx.from) === getAddress(AGENT), tx.from],
  ['payment  sent through Altana, acting as the owner\'s wallet', getAddress(tx.to) === getAddress(ORCHESTRATOR), tx.to],
  ['payment  confirmed on Celo', receipt.status === 'success', `block ${receipt.blockNumber}`],
  [`payment  carries the attribution tag ${CODE}`, Boolean(tag?.codes?.includes(CODE)), JSON.stringify(tag)],
  ['payment  the payroll contract paid Tommy exactly ₦1,500 in cNGN', toFreelancer === 1_500_000_000n, `${formatUnits(toFreelancer, 6)} cNGN to ${FREELANCER}`],
  ['stop     the owner\'s wallet revoked the agent\'s key', getAddress(rtx.from) === getAddress(OWNER) && getAddress(rtx.to) === getAddress(OWNER) && rtx.input.startsWith(REVOKE_SELECTOR), `${rtx.input.slice(0, 10)} from ${rtx.from}`],
  ['stop     confirmed on Celo', rreceipt.status === 'success', `block ${rreceipt.blockNumber}`],
];
// The agent's key was given back afterwards (E-021), so "stopped" is proven by the revoke itself, not by today's state.
const key = await pub.readContract({ address: OWNER, abi: parseAbi(['function getKey(bytes32) view returns ((uint40 expiry, uint8 keyType, bool isSuperAdmin, bytes publicKey))']), functionName: 'getKey', args: ['0x655198e5d3b27ac148df494a3b87f73f2aeba50bcfaa838c9c126e7216df4750'], blockNumber: rreceipt.blockNumber })
  .then(() => 'present', (e) => (/e57b6304|KeyDoesNotExist/.test(String(e?.message)) ? 'gone' : 'unreadable'));
checks.push(['stop     the agent\'s key was gone in that same block', key === 'gone', `getKey at block ${rreceipt.blockNumber}: ${key}`]);

console.log(`Checking on Celo: payment ${RUN.slice(0, 6)}…${RUN.slice(-4)} (₦1,500 to Tommy) and stop ${REVOKE.slice(0, 6)}…${REVOKE.slice(-4)}`);
for (const [what, ok, detail] of checks) console.log(`${ok ? 'PASS' : 'FAIL'}  ${what}  (${detail})`);
process.exit(checks.every((c) => c[1]) ? 0 : 1);
