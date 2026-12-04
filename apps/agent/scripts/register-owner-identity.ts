// Registers an ERC-8004 identity owned by the owner's Altana wallet, the wallet Loops House now has on file: its
// "Verify" credits a relayed transaction to the wallet that signed the intent, which for every pay run is the owner's
// wallet, not the agent EOA (agent 10095, E-013). The owner EOA sends it itself (EIP-7702 account), tagged, so
// register() mints to msg.sender = the owner wallet and sets its agentWallet to it.
//   node --env-file=.env scripts/register-owner-identity.ts          simulate only
//   node --env-file=.env scripts/register-owner-identity.ts --live   send
import { writeFileSync } from 'node:fs';
import { createPublicClient, createWalletClient, http, parseAbi, type Hex } from 'viem';
import { celo } from 'viem/chains';
import { privateKeyToAccount } from 'viem/accounts';
import { toDataSuffix, verifyTx } from '@celo/attribution-tags';

const REGISTRY = '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432'; // ERC-8004 Identity Registry on Celo (CONTEXT)
const AGENT_URI = 'https://albashi.vercel.app/.well-known/agent-registration.json'; // the same file as agent 10095
const transport = http('https://forno.celo.org', { retryCount: 4 });
const pub = createPublicClient({ chain: celo, transport });
const owner = privateKeyToAccount(process.env.OWNER_KEY as Hex);
const wallet = createWalletClient({ account: owner, chain: celo, transport, dataSuffix: toDataSuffix(process.env.ATTRIBUTION_CODE!) });
const abi = parseAbi([
  'function register(string agentURI) returns (uint256 agentId)',
  'function balanceOf(address owner) view returns (uint256)',
  'function ownerOf(uint256 tokenId) view returns (address)',
  'function tokenURI(uint256 tokenId) view returns (string)',
  'event Registered(uint256 indexed agentId, string agentURI, address indexed owner)',
]);

if (owner.address !== '0x0EcaaFc1Bd6f7033d6eb038d8Cbc8a55f900D4B1') throw new Error(`OWNER_KEY is ${owner.address}, not the owner wallet`);
const before = await pub.readContract({ address: REGISTRY, abi, functionName: 'balanceOf', args: [owner.address] });
const { result: nextId, request } = await pub.simulateContract({ account: owner, address: REGISTRY, abi, functionName: 'register', args: [AGENT_URI] });
const gas = await pub.estimateContractGas({ account: owner, address: REGISTRY, abi, functionName: 'register', args: [AGENT_URI] });
const price = await pub.getGasPrice();
console.log(`owner ${owner.address} holds ${before} identities; simulated register → agent ${nextId}, gas ${gas}, ~${Number(gas * price) / 1e18} CELO`);
if (!process.argv.includes('--live')) process.exit(0);

const hash = await wallet.writeContract(request);
console.log(`sent ${hash}`);
const rc = await pub.waitForTransactionReceipt({ hash, retryCount: 10 });
let attribution = null;
for (let i = 0; i < 10 && !attribution; i++) { attribution = await verifyTx({ client: pub, hash }).catch(() => null); if (!attribution) await new Promise((r) => setTimeout(r, 1500)); }
const ev = rc.logs.find((l) => l.address.toLowerCase() === REGISTRY.toLowerCase() && l.topics.length === 3);
const agentId = ev ? BigInt(ev.topics[1]!) : nextId;
const [ownerOf, uri, after] = await Promise.all([
  pub.readContract({ address: REGISTRY, abi, functionName: 'ownerOf', args: [agentId] }),
  pub.readContract({ address: REGISTRY, abi, functionName: 'tokenURI', args: [agentId] }),
  pub.readContract({ address: REGISTRY, abi, functionName: 'balanceOf', args: [owner.address] }),
]);
const out = { label: 'erc8004-register-owner', hash, status: rc.status, blockNumber: rc.blockNumber, gasUsed: rc.gasUsed, effectiveGasPrice: rc.effectiveGasPrice, registry: REGISTRY, agentId, owner: ownerOf, tokenURI: uri, ownerBalance: after, attribution };
const j = JSON.stringify(out, (_, v) => (typeof v === 'bigint' ? v.toString() : v), 2);
writeFileSync(new URL(`../../../docs/evidence/E-022-erc8004-register-owner-${hash.slice(0, 8)}.json`, import.meta.url), j);
console.log(j);
