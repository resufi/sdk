import type { ChainId } from "./chains.js";

/** Tier order is fixed everywhere: 0 Junior, 1 Middle, 2 Senior. */
export type Tier = "junior" | "middle" | "senior";
export const TIERS: Tier[] = ["junior", "middle", "senior"];
export const tierIndex = (t: Tier): number => TIERS.indexOf(t);

export type EconomicModel = "coupon" | "fee";

export type Pool = {
	/** Stable id, e.g. "base-nvda". */
	id: string;
	chain: ChainId;
	/** The underlying asset symbol, e.g. "NVDA", "WETH". */
	symbol: string;
	model: EconomicModel;
	vault: string;
	asset: string;
	assetDecimals: number;
	/** Tier share tokens, Junior -> Middle -> Senior. */
	trancheTokens: [string, string, string];
};

/**
 * The deployed EVM pools. Addresses are the current mainnet deployment; the
 * canonical list lives in each contract repo's deployments folder. Non-EVM
 * pools (Solana, TON) are not covered by this SDK.
 */
export const POOLS: Pool[] = [
	{
		id: "base-msft",
		chain: "base",
		symbol: "MSFT",
		model: "coupon",
		vault: "0xbdE9A67503AbF98cE4ac27383fD73487A2e00158",
		asset: "0xB200000000000000000000Ab99cFa739E253872B",
		assetDecimals: 8,
		trancheTokens: [
			"0xE73c37DCCdF52e9f63B73c06ea1CA86be3F8D2D4",
			"0x0649f53E182ba062bf7560193b7480250cd807CF",
			"0xb878f4349Cb25702472fF55732a31455f3DB3345",
		],
	},
	{
		id: "base-nvda",
		chain: "base",
		symbol: "NVDA",
		model: "coupon",
		vault: "0x2D5cf1c6337443AAAa349119A2FAA9e719f566E3",
		asset: "0xb20000000000000000000078ee7ce2fE4908108C",
		assetDecimals: 8,
		trancheTokens: [
			"0x868d3A8E1a55fb953Ca7b443D334fde60f33dFEB",
			"0xBa381a91B5eDA6b4E81c5dF9ec7625600398c2E6",
			"0xa62Ce45DB8C157CB972b98f466A16a8A6dE87Af3",
		],
	},
	{
		id: "arbitrum-weth",
		chain: "arbitrum",
		symbol: "WETH",
		model: "coupon",
		vault: "0xE078943a7C021b5d9ADCD94F2bC3A52C8fa26FE6",
		asset: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1",
		assetDecimals: 18,
		trancheTokens: [
			"0xB5bb6A23096566c00652CBb3b8Ab8683Bfe3cBbe",
			"0xbb62765f8f3cB9bd06a12636aF2cF7B7BF02350f",
			"0xD3e5E6fa025D11b0F22b65DA16FA1d3F192B1752",
		],
	},
	{
		id: "arbitrum-waeth",
		chain: "arbitrum",
		symbol: "waETH",
		model: "coupon",
		vault: "0x7cfcc8fc421D54b1Af2D224C14e929521f63B6A6",
		asset: "0x4cE13a79f45C1Be00BdABD38B764aC28C082704E",
		assetDecimals: 18,
		trancheTokens: [
			"0xfFF07484455d76af25Af163F3388Fea0b9E00e44",
			"0x42306C1FeC6b7DD48298d6fED6ab938ca08c18C6",
			"0xAa411fC7fc40a61E9d5d8510b3738b9eD06eEDb6",
		],
	},
	{
		id: "base-waeth",
		chain: "base",
		symbol: "waETH",
		model: "coupon",
		vault: "0x1926dFE8C44F3f6bd7957EA9aFAa08C7CD38dAcD",
		asset: "0xe298b938631f750DD409fB18227C4a23dCdaab9b",
		assetDecimals: 18,
		trancheTokens: [
			"0xE2285eC35624B8968Ce437D9dA6Be51163EA187c",
			"0xC8B400f20F2665a831B431e86399A5519928C476",
			"0xE0088a78147a67608cC288C9E9ce13e204cb346a",
		],
	},
	{
		id: "robinhood-spy",
		chain: "robinhood",
		symbol: "SPY",
		model: "coupon",
		vault: "0xa639fB9C115E0C7f71119137e69080B6472526F9",
		asset: "0x117cc2133c37B721F49dE2A7a74833232B3B4C0C",
		assetDecimals: 18,
		trancheTokens: [
			"0x162507d813030eB5845e349787a8F040f1cc2F63",
			"0xE078943a7C021b5d9ADCD94F2bC3A52C8fa26FE6",
			"0xB5bb6A23096566c00652CBb3b8Ab8683Bfe3cBbe",
		],
	},
	{
		id: "hyperevm-hlp",
		chain: "hyperevm",
		symbol: "HLP",
		model: "coupon",
		vault: "0xa71B73207fB0B76d37413E7F3420AeFAaf22b264",
		asset: "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
		assetDecimals: 6,
		trancheTokens: [
			"0xe9A391a5417Cd6fFd4396b2049790E3C8DeD0CC4",
			"0xAF908F4BA0C5722326475aCD6911B1a483A42dB5",
			"0xdD0C964aE11d84e01133B0Ac3E9B12Dd6aF2055B",
		],
	},
	{
		id: "monad-aprmon",
		chain: "monad",
		symbol: "aprMON",
		model: "coupon",
		vault: "0x80669f196620597AC5740416CB85754761Ccb786",
		asset: "0x0c65A0BC65a5D819235B71F554D210D3F80E0852",
		assetDecimals: 18,
		trancheTokens: [
			"0xa639fB9C115E0C7f71119137e69080B6472526F9",
			"0x162507d813030eB5845e349787a8F040f1cc2F63",
			"0xE078943a7C021b5d9ADCD94F2bC3A52C8fa26FE6",
		],
	},
];

export function getPool(id: string): Pool {
	const p = POOLS.find((x) => x.id === id);
	if (!p) throw new Error(`Unknown pool: ${id}`);
	return p;
}

export function poolsOfChain(chain: ChainId): Pool[] {
	return POOLS.filter((p) => p.chain === chain);
}
