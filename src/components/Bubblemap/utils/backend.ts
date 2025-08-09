import axios from 'axios';

// Check if backend URL is configured
if (!import.meta.env.VITE_API_URL) {
	console.error('VITE_API_URL is not configured. Please create a .env.local file with this variable.');
}

// Create axios instance with base configuration
const backendApi = axios.create({
	baseURL: import.meta.env.VITE_API_URL ?? '',
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
});

export type AccountInformation = {
	name: string;
	type: string;
	created_at: string;
};

export async function getAccountInformation(address: string) {
	if (!import.meta.env.VITE_API_URL) {
		throw new Error('Backend URL not configured. Please set VITE_API_URL in .env.local');
	}

	try {
		const response = await backendApi.get<AccountInformation>('/accounts/information', {
			params: {
				address,
			},
		});

		return {
			name: 'Test wallet',
			type: 'wallet',
			created_at: new Date().toString(),
		};

		return response.data;
	} catch (error) {
		console.error(`Failed to get account information for ${address}:`, error);
		throw error;
	}
}

export type AssetInformation = {
	name: string;
	symbol: string;
	decimals: number | null;
	image: string | null;
	image_data: string | null;
	description: string | null;
	tonapi_image_url: string | null;
};

export type BalanceItem = {
	asset: string;
	amount: string;
	asset_information: AssetInformation;
};

export type AccountBalance = {
	balance: BalanceItem[];
};

export type BalanceHistoryPoint = {
	amount: string;
	timestamp: number;
};

export type AssetBalanceHistory = {
	asset: string;
	history: BalanceHistoryPoint[];
};

export type AccountBalanceHistory = AssetBalanceHistory[];

export async function getAccountBalanceHistory(address: string) {
	const response = await backendApi.get<AccountBalanceHistory>('/accounts/balance/history', {
		params: {
			address,
		},
	});

	return response.data;
}

export async function getAccountBalance(address: string) {
	const response = await backendApi.get<AccountBalance>('/accounts/balance', {
		params: {
			address,
		},
	});

	return response.data;
}
