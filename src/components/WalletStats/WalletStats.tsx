import React, { useEffect, useState } from 'react';
import styles from './WalletStats.module.scss';
import SimpleTabs from '../SimpleTabs/SimpleTabs';
import { ExchangeIcon, ScreenshotIcon } from '../Icons';
import tonImage from '/ton-asset-image.webp';
import AssetsDonut from './AssetsDonut';
import ethImage from '/eth.logo.png';
import bitcoinImage from '/bitcoin.logo.png';
import Assets from './Assets';
import type { IAsset } from '../../redux/slice/indexatorSlice';
import axios from 'axios';
import { useAppSelector } from '../../redux/reduxStore';
import { useQuery } from '@tanstack/react-query';

const mock = [
	{
		asset: 'TON',
		image: tonImage,
		percentage: 10,
	},
	{
		asset: 'USDT',
		image: 'https://tether.to/images/logoCircle.png',
		percentage: 40,
	},
	{
		asset: 'ETH',
		image: ethImage,
		percentage: 10,
	},
	{
		asset: 'BTC',
		image: bitcoinImage,
		percentage: 20,
	},
];

const mockAssets: IAsset[] = [
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},

	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'ETH',
		image: ethImage,
		amount: 12300,
		asset: 'Etherium',
		mCap: 49000000,
		price: 120,
		markers: ['scam'],
	},
	{
		symbol: 'LAST',
		image: ethImage,
		amount: 12300,
		asset: 'LAST',
		mCap: 49000000,
		price: 120,
		markers: ['LAST'],
	},
];

interface Props {
	fullscreenButton: React.ReactNode;
}

const WalletStats: React.FC<Props> = ({ fullscreenButton }) => {
	const address = useAppSelector((state) => state.indexator.pickedAddress?.address);

	const fetchAssets = async () => {
		const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/b2b/get_info/${address}`);
		return data;
	};
	const { data } = useQuery({ queryKey: ['indexatorAssets'], queryFn: fetchAssets, enabled: !!address });

	useEffect(() => {
		
	}, [data]);

	const [pickedTab, setPickedTab] = useState<string>('Assets');
	return (
		<div className={styles.statsWrapper}>
			<SimpleTabs list={['Assets', 'NFT']} picked={pickedTab} setPicked={setPickedTab} />

			<div className={styles.infoCard}>
				<div className={styles.header}>
					<div className={styles.df}>
						<ExchangeIcon />
						<span className={styles.totalExchangeValue}>${123123}</span>
					</div>

					<div className={styles.df}>
						<ScreenshotIcon />
						{fullscreenButton}
					</div>
				</div>

				<div className={styles.donut}>
					<AssetsDonut assetsList={mock} />
				</div>
			</div>

			<Assets assets={mockAssets} />
		</div>
	);
};

export default WalletStats;
