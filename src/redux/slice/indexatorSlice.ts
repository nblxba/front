import { createSlice } from '@reduxjs/toolkit';
import { txs } from './data';

export interface IAddressInfo {
	name: string | null;
	address: string;
	balance: number;
	createdAt: number;

	accountInfo: {
		username: string;
		subtitle: string;
		description: string;
		id: number | string;
		socials: [
			{
				title: string;
				description: string;
				id: string | number;
				link: {
					short: string;
					url: string;
				};
			},
		];
	};
}

export interface ITransaction {
	id: string;
	direction: 'in' | 'out';
	sender: string; // address
	receiver: string; // address
	time: number; // мс
	comment: string; // memo/комментарий
	symbol: string; // TON | ETH | USDT | ... | DOGS etc.
	asset: string; // Toncoin | Notcoin и тд
	image: string; // url
	usdvalue: number; // Ценность  в $ на момент совершения транзакции
	amount: number; // Значение актива (напрмиер 10 USDT или 120 notcoin)
	markers: string[];
	op: string;
	dex: null | 'stonfi' | 'dedust';
}

export interface IAsset {
	symbol: string;
	image: string;
	amount: number;
	asset: string;
	mCap: number;
	price: number;
	markers: string[];
}

export interface IndexatorSliceInterface {
	dateRange: [number, number];
	transactions: ITransaction[];
	filteredTransactions: ITransaction[];
	currentAddress: string;
	pickedAddress: {
		address: string;
		name: string | null;
		balance: string | number;
		createdAt: number;
	} | null;
}

const initialState: IndexatorSliceInterface = {
	dateRange: [Date.now() - 8.64e7 * 300, Date.now()],
	transactions: [],
	filteredTransactions: txs["UQAR1kzY08SRhiYpN14-jSoxYIB1iGaTrNOiTkE57kJBKvJQ"],
	pickedAddress: null,
	currentAddress: '',
};

const indexatorSlice = createSlice({
	name: 'indexator',
	initialState,
	reducers: {
		setCurrentAddress: (state, { payload }) => {
			state.currentAddress = payload;
		},
		setPickedAddress: (state, { payload }) => {
			state.pickedAddress = { address: payload?.address, name: null, balance: 0, createdAt: 0 };
		},
		setTransactions: (state, { payload }) => {
			state.transactions = payload.transactions;
			state.filteredTransactions = payload.transactions;
		},
	},
});

export const { setTransactions, setPickedAddress } = indexatorSlice.actions;

export default indexatorSlice.reducer;
