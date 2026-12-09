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
		vault: "0xF0cE54781BC29B1FF60915d006628ffeDB5b093C",
		asset: "0xB200000000000000000000Ab99cFa739E253872B",
		assetDecimals: 8,
		trancheTokens: [
			"0x10e20a806F55E8C48771F5b59bdbB227fC5FCbaC",
			"0xb560Ee3cFbb03910D2cEf6453BEE4B856D7d5B42",
			"0xA9F4A807D2d3D7D7201b493e41265a5a57A0e739",
		],
	},
	{
		id: "base-nvda",
		chain: "base",
		symbol: "NVDA",
		model: "coupon",
		vault: "0xaE2746ec22EF9D5821B29AD201fCabcDd5ACF0ea",
		asset: "0xb20000000000000000000078ee7ce2fE4908108C",
		assetDecimals: 8,
		trancheTokens: [
			"0x2Ea7A03B0643449a3FE5a4B8101B650a2db7aDf5",
			"0xEF317Ed9383B0A814356bCbA9140D89720ee1DB5",
			"0xdb148b3DB6f34F44358540C6f780cDa412470044",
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
