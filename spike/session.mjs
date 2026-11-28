// Read-only: what the agent's session key may do on the owner's Altana wallet, read from Celo mainnet now.
// No wallet, no keys.   cd spike && npm ci && node session.mjs [--block <n>]   (--block reads the wallet as it was then)
// Prints the key's expiry, every call it is allowed to make (the allowlist) and its spending caps.
import { createPublicClient, http, formatEther, parseAbi } from 'viem';
import { celo } from 'viem/chains';

const OWNER = '0x0EcaaFc1Bd6f7033d6eb038d8Cbc8a55f900D4B1';        // the agency owner's Altana wallet
const KEY = '0x655198e5d3b27ac148df494a3b87f73f2aeba50bcfaa838c9c126e7216df4750'; // the agent's session key
const NAMES = {
  '0xfa8d963525d5f28427b897a0c761c744a43e59af': 'PayRun, Albashi\'s payroll contract',
  '0xaf140d0416a994aebb3fa6212b16ce6700f09751': 'Altana\'s Orchestrator (pays relay fees)',
};
// 0x32323232 is Porto's "any function" selector: Altana's default grant to its own Orchestrator, for relay fees.
const CALLS = { '0xac219ae6': 'run(payslip)', '0x32323232': 'any call' };
const NATIVE = '0x0000000000000000000000000000000000000000';
const PERIOD = ['a minute', 'an hour', 'a day', 'a week', 'a month', 'a year', 'forever'];
const ACCOUNT = parseAbi([
  'function getKey(bytes32) view returns ((uint40 expiry, uint8 keyType, bool isSuperAdmin, bytes publicKey))',
  'function canExecutePackedInfos(bytes32) view returns (bytes32[])',
  'function spendInfos(bytes32) view returns ((address token, uint8 period, uint256 limit, uint256 spent, uint256 lastUpdated, uint256 currentSpent, uint256 current)[])',
]);

const pub = createPublicClient({ chain: celo, transport: http('https://forno.celo.org', { retryCount: 4 }) });
const at = process.argv.indexOf('--block');
const block = at > 0 ? BigInt(process.argv[at + 1].replace(/[,_]/g, '')) : await pub.getBlockNumber();
const read = (functionName) => pub.readContract({ address: OWNER, abi: ACCOUNT, functionName, args: [KEY], blockNumber: block });
const short = (a) => `${a.slice(0, 6)}…${a.slice(-4)}`;
// Only the wallet's own KeyDoesNotExist (0xe57b6304) means "no key"; any other failure is a failed read, and says so.
const key = await read('getKey').catch((e) => { if (/e57b6304|KeyDoesNotExist/.test(String(e?.message))) return null; throw e; });
console.log(`The agent's session key ${short(KEY)} on the owner's wallet ${short(OWNER)}, Celo block ${block}`);
if (!key || key.expiry === 0) {
  console.log('KEY        not on the wallet (KeyDoesNotExist): the agent can do nothing');
  process.exit(0);
}
const [packed, caps] = await Promise.all([read('canExecutePackedInfos'), read('spendInfos')]);
const expiry = new Date(Number(key.expiry) * 1000);
console.log(`EXPIRY     ${expiry.toUTCString().slice(5, 22)} UTC${expiry < new Date() ? '  (expired)' : ''}`);
packed.forEach((p, i) => {
  const to = `0x${p.slice(2, 42)}`;
  const sel = `0x${p.slice(58, 66)}`;
  const what = CALLS[sel] ?? (sel === '0x00000000' ? 'any call' : sel);
  console.log(`${(i ? '' : 'ALLOWLIST').padEnd(9)}  ${short(to)}  ${what.padEnd(12)}  ${NAMES[to.toLowerCase()] ?? 'unknown contract'}`);
});
for (const c of caps) {
  const token = c.token.toLowerCase() === NATIVE ? 'CELO' : short(c.token);
  console.log(`CAP        ${Number(formatEther(c.limit)).toFixed(2)} ${token} ${PERIOD[c.period] ?? `period ${c.period}`} in network fees; spent this period ${Number(formatEther(c.currentSpent)).toFixed(2)}`);
}
