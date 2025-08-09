import React from 'react';
import styles from './TransactionsBar.module.scss';
import { IncomeIcon, MouseIcon } from '../../../components/Icons';
import {  type ITransaction } from '../../../redux/slice/indexatorSlice';

import stonfiLogo from '/stonfi.logo.png';
import dedustLogo from '/dedust.logo.png';
import { useNavigate } from 'react-router-dom';
import Copy from '../../../components/Copy/Copy';

interface Props {
	tx: ITransaction;
	isFull: boolean;
}

const TransactionItem: React.FC<Props> = ({ tx, isFull }) => {
	const isIncome = tx.direction === 'in';
	const navigate = useNavigate();

	const handlePickAddress = () => {
		navigate(`/indexator/${tx.sender}`);
	};

	return (
		<div className={styles.transaction} onClick={handlePickAddress}>
			<div className={isFull ? styles.gridFull : styles.grid}>
				{tx.dex === 'stonfi' && (
					<div className={styles.dex}>
						<img src={stonfiLogo} alt="" />
					</div>
				)}

				{tx.dex === 'dedust' && (
					<div className={styles.dex}>
						<img src={dedustLogo} alt="" />
					</div>
				)}

				{tx.dex === null && <IncomeIcon isIncome={isIncome} />}

				<div className={styles.gridItem}>
					<div className={styles.doubled}>
						<div className={styles.address}>
							<p className="bold-14">
								{isFull ? `${tx.sender.slice(0, 6)}...${tx.sender.slice(-8)}` : `${tx.sender.slice(0, 4)}...${tx.sender.slice(-4)}`}
							</p>
							<Copy toCopy={tx.sender} />
						</div>

						<div className={styles.markers}>
							<MouseIcon />
							<MouseIcon />
							<MouseIcon />
						</div>
					</div>
				</div>

				<div className={styles.gridItem}>
					<div className={styles.doubled}>
						<p className="bold-14">{formatDate(Number(tx.time))}</p>
						{!isFull && <p className={`regular-dim-14 ${styles.comment}`}>{tx.comment}</p>}
					</div>
				</div>

				{isFull && (
					<>
						<div className={styles.gridItem}>
							<div className={styles.comment}>
								<p className="regular-dim-14">{tx.comment}</p>
							</div>
						</div>

						<div className={styles.gridItem}>
							<p className="bold-14">{tx.op}</p>
						</div>

						<div className={styles.gridItem}>
							<p className="regular-dim-12">${Number(tx.usdvalue).toFixed(2)}</p>
						</div>
					</>
				)}

				<div className={styles.gridItem} style={{ justifyContent: 'flex-end' }}>
					<div className={styles.doubled}>
						<p className={`bold-14 ${styles.qty}`} style={{ color: isIncome ? 'var(--green)' : 'var(--red)' }}>
							{isIncome ? '-' : '+'}
							{tx.amount} {tx.symbol}
						</p>

						<p className="regular-dim-12" style={{ textAlign: 'right' }}>
							${Number(tx.usdvalue).toFixed(2)}
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TransactionItem;

export function formatDate(time: number | string, convertToMs?: boolean) {
	const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

	let timestamp: number = Number(time);

	if (convertToMs) {
		timestamp = timestamp * 1000;
	}

	const date = new Date(timestamp);

	const day = date.getDate();
	const month = date.getMonth();

	const hh = date.getHours() < 10 ? `0${date.getHours()}` : date.getHours();
	const mm = date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes();
	const ss = date.getSeconds() < 10 ? `0${date.getSeconds()}` : date.getSeconds();

	return `${day} ${months[month]}, ${hh}:${mm}:${ss}`;
}
