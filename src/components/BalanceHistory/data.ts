export interface IBalanceHistoryItem {
	amount: string;
	timestamp: number;
}

export interface IBalanceHistoryAsset {
	asset: string;
	history: IBalanceHistoryItem[];
}