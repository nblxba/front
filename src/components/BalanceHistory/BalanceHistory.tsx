import React from 'react';
import styles from './BalanceHistory.module.scss';
import { useAppSelector } from '../../redux/reduxStore';
import { ScreenshotIcon } from '../Icons';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

import { AnimatePresence, motion } from 'motion/react';
import { fromNano } from '@ton/ton';
import Chart from './Chart';

interface Props {
	fullscreenButton: React.ReactNode;
}

export interface IBalanceHistory {
	asset: string;
	history: {
		amount: string;
		timestamp: number;
	}[];
}

const fetchBalanceHistory = async (address: string | undefined, dateRange: number[]): Promise<IBalanceHistory | null> => {
	if (!address) {
		console.log('no address');
		return null;
	}
	// const months = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May.', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
	// const address = 'UQBph1eC6v7gFp4WRrbvZqKIQU16WROqUwH98b_-RABCoOYd';

	const { data } = await axios.get<IBalanceHistory[]>(`${import.meta.env.VITE_API_URL}/api/v1/accounts/balance/history`, {
		params: {
			address,
			ustart_time: Math.floor(dateRange[0] / 1000),
			uend_time: Math.floor(dateRange[1] / 1000),
		},
	});

	console.log(data);

	const ton = data.find((a) => a.asset === 'TON');

	if (!ton) {
		return {
			asset: 'TON',
			history: [],
		};
	}

	ton.history = ton.history.map((h) => {
		return { amount: fromNano(h.amount), timestamp: h.timestamp };
	});

	return ton;
};

const BalanceHistory: React.FC<Props> = ({ fullscreenButton }) => {
	const dateRange = useAppSelector((state) => state.indexator.dateRange);
	const currentAddress = useAppSelector((state) => state.indexator.pickedAddress?.address);

	const { data, isLoading } = useQuery<IBalanceHistory | null, Error>({
		queryKey: ['balanceHistory', currentAddress],
		queryFn: () => fetchBalanceHistory(currentAddress, dateRange),
		enabled: !!currentAddress,
	});

	return (
		<div className={styles.wrapper}>
			<div className={styles.header}>
				<div className={styles.leftside}>
					<h2 className={styles.headerTitle}>Balance history</h2>

					<div className={styles.dateRangeWrapper}>
						<AnimatePresence>
							{!isLoading && (
								<motion.div initial={{ bottom: -16 }} animate={{ bottom: 0 }} className={styles.dateRangeMotion}>
									<div className={styles.dateRange}>
										<p className={styles.date}>{formatDate(dateRange[0])}</p>
										<span>-</span>
										<p className={styles.date}>{formatDate(dateRange[1])}</p>
									</div>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</div>

				<div className={styles.rightside}>
					<ScreenshotIcon />
					{fullscreenButton}
				</div>
			</div>

			{data ? (
				<div className={styles.chart}>
					<Chart data={data} />
				</div>
			) : (
				<div style={{ color: 'var(--text-dim)' }}>No address</div>
			)}
		</div>
	);
};

export default BalanceHistory;

function formatDate(timestamp: number) {
	const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
	const date = new Date(timestamp);

	return `${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()}`;
}
