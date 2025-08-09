import { TonApiClient, type TonTransferAction } from '@ton-api/client';
import { Address } from '@ton/core';

// Define our Transfer type
type Transfer = {
	dex: string | null; // Name of the DEX. eg Ston.fi, Dedust
	time: number; // Timestamp of the transaction
	asset: string; // Name of jetton: TON, Hydra, etc
	amount: number; // Amount transferred
	cp: string; // The other address of the transaction
	symbol: string; // Symbol of the asset
	direction: 'in' | 'out'; // Direction of transfer
	icon?: string;
	comment?: string;
};

const client = new TonApiClient({
	apiKey: '',
});

export async function getTransfers(addressStr: string) {
	const address = Address.parse(addressStr);

	const response = await client.accounts.getAccountEvents(address, {
		limit: 100,
	});

	if (!response?.events) {
		return [];
	}

	const transfers: Transfer[] = [];

	response.events.forEach((event) => {
		const timestamp = event.timestamp;

		event.actions.forEach((action) => {
			const txInfo = action.type === 'JettonTransfer' ? action.JettonTransfer : action.type === 'TonTransfer' ? action.TonTransfer : undefined;

			if (!txInfo) {
				return;
			}

			if (!txInfo?.recipient || !txInfo?.sender) {
				return;
			}

			// TODO: an errror in JettonTransferAction makes sender: any.
			// Coercing to TonTransferAction for now.
			const { sender, recipient, comment, amount: nativeAmount } = txInfo as TonTransferAction;

			const jetton = 'jetton' in txInfo ? txInfo.jetton : undefined;

			const direction = sender.address.equals(address) ? 'out' : 'in';

			const cp = direction === 'out' ? recipient.address.toString() : sender.address.toString();

			const decimals = jetton?.decimals ?? 9;
			const amount = Number(nativeAmount) / 10 ** decimals;

			transfers.push({
				dex: null,
				time: timestamp,
				asset: jetton?.name ?? 'TON',
				symbol: jetton?.symbol ?? 'TON',
				amount,
				comment,
				cp,
				direction,
				icon: jetton?.image,
			});
		});
	});
	return transfers;
}

export async function getRates(tokens: string[]) {
	const ratesResponse = await client.rates.getRates({
		tokens,
		currencies: ['USD'],
	});

	return ratesResponse.rates;
}

// Fallback function to get account info from tonapi when backend is not available
export async function getAccountInfoTonapi(addressStr: string) {
	const address = Address.parse(addressStr);

	// Get account balance from tonapi
	const account = await client.accounts.getAccount(address);
	const jettons = await client.accounts.getAccountJettonsBalances(address);

	const tonBalance = Number(account.balance) / 10 ** 9;

	// Get jetton balances
	const jettonBalances = jettons.balances.map((jetton) => {
		const decimals = jetton.jetton.decimals ?? 9;
		const balance = Number(jetton.balance) / 10 ** decimals;

		return {
			symbol: jetton.jetton.symbol ?? 'Unknown',
			name: jetton.jetton.name ?? 'Unknown Token',
			balance: balance,
			address: jetton.jetton.address.toString(),
			decimals: decimals,
			image: jetton.jetton.image,
		};
	});

	return {
		balance: tonBalance,
		jettonBalances: jettonBalances,
	};
}
