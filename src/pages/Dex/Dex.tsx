import React, { useState } from 'react';
import styles from './Dex.module.scss';
import ResizableGrid from '../../components/ResizableGrid/ResizableGrid';
import DexTransactionsBar from '../../components/DexTransactionsBar/DexTransactionsBar';
import ethImage from '/eth.logo.png';
import JettonInfo from '../../components/JettonInfo/JettonInfo';
import JettonHolders from '../../components/JettonHolders/JettonHolders';
import BubbleMap from '../../components/Bubblemap/BubbleMap';

const localStorageKeys = {
	fullscreenInfoKey: 'dexFullscreenInfo',
	columnsWidthKey: 'dexWidths',
	leftColumnKey: 'dexLeftHeights',
	rightColumnKey: 'dexRightHeights',
};
export interface ICoin {
	address: string;
	supply: number;
	image: string;
	name: string;
	description: string;
	type: 'sell' | 'buy' | string;
	price: number;
	qty: number;
	total: number;
	date: number;
	isOriginal: boolean;
	isStandartMaster: boolean;
	isStandartJetton: boolean;
	isRevoked: boolean;
	communityTrust: {
		likes: number;
		dislikes: number;
	};
}

export interface IJettonHolders {
	totalHolders: number;
	list: IJettonHolder[];
}

export interface IJettonHolder {
	address: string;
	value: number;
	usdValue: number;
	volume: number;
}

const Dex: React.FC = () => {
	const [isFull, setIsFull] = useState<boolean>(false);
	const jettonHolders: IJettonHolders = {
		totalHolders: 12200,
		list: [
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 1000000,
				usdValue: 120000,
				volume: 90,
			},

			{
				address: 'UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq',
				value: 100000,
				usdValue: 10000,
				volume: 10,
			},
		],
	};
	const coin = {
		name: 'Coin name',
		description: '$ETH coin desctiption sdaflasd asl;kdjfas dfjasdkjfjl kas asdfas fas df asdf asdf asdf asdfdfjkl ',
		address: 'UQCd43KdY_lTwTNp46ILL5_dCX8frPublTo2ZhIAN9qvwOMd',
		supply: 1000000000,
		image: ethImage,
		type: 'sell',
		price: 12.33,
		qty: 40,
		total: 120,
		date: Date.now() - 12000,
		isOriginal: true,
		isStandartMaster: true,
		isStandartJetton: false,
		isRevoked: true,
		communityTrust: {
			likes: 123,
			dislikes: 11,
		},
	};

	return (
		<div className={styles.wrapper}>
			<div className={styles.dex}>
				<ResizableGrid
					localStorageKeys={localStorageKeys}
					topLeftChildren={<JettonInfo coin={coin} />}
					topRightChildren={<></>}
					bottomLeftChildren={({ fullscreenButton }) => <JettonHolders jettonHolders={jettonHolders} fullscreenButton={fullscreenButton} />}
					bottomRightChildren={<BubbleMap page="dex" />}
				/>
			</div>
			<DexTransactionsBar isFull={isFull} setIsFull={setIsFull} coin={coin} />
		</div>
	);
};

export default Dex;
