import React, { useEffect, useRef, useState } from 'react';
import styles from './DexTransactionsBar.module.scss';
import Copy from '../Copy/Copy';
import { formatDate } from '../../pages/Indexator/TransactionsBar/TransactionItem';
import SimpleTabs from '../SimpleTabs/SimpleTabs';
import { FilterIcon } from '../Icons';
import type { ICoin } from '../../pages/Dex/Dex';

interface Props {
	isFull: boolean;
	setIsFull: React.Dispatch<React.SetStateAction<boolean>>;
	coin: ICoin;
}

const tabs = ['Trades', 'Contract', 'Liquidity'];

const DexTransactionsBar: React.FC<Props> = ({ coin }) => {
	const [pickedTab, setPickedTab] = useState<string>(tabs[0]);
	const topsideRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {}, []);

	return (
		<div className={styles.wrapper}>
			<div className={styles.topside} ref={topsideRef}>
				<div className={styles.block}>
					<div className={styles.info}>
						<div className={styles.coinImage}>
							<img src={coin.image} alt="" />
						</div>

						<div className={styles.coinInfoContent}>
							<h2 className={styles.coinName}>{coin.name}</h2>
							<p className={styles.coinDescription}>{coin.description}</p>
						</div>
					</div>
				</div>
				<div className={styles.block}>
					<div className={styles.address}>
						<p className={styles.addressText}>{coin.address}</p>
						<Copy toCopy={coin.address} />
					</div>
				</div>

				<div className={styles.block}>
					<p className={styles.supply}>
						Supply: <span>{new Intl.NumberFormat('ru-RU').format(coin.supply)}</span>
					</p>
					<p className={styles.created}>
						Created at: <span>{formatDate(Date.now())}</span>
					</p>
				</div>
			</div>
			<div className={styles.tabs}>
				<SimpleTabs picked={pickedTab} setPicked={setPickedTab} list={tabs} />
			</div>
			<div className={styles.history} style={{ height: `calc(100% - ${topsideRef.current?.clientHeight}px)` }}>
				<div className={`${styles.historyItem} ${styles.lore}`}>
					<div className={`${styles.t1} ${styles.columnTitle}`}>
						<p className={styles.columnTitleText}>Acc</p>
						<FilterIcon />
					</div>

					<div className={`${styles.columnTitle} ${styles.t2}`}>
						<p className={styles.columnTitleText}>Type</p>
						<FilterIcon />
					</div>

					<div className={`${styles.columnTitle} ${styles.t3}`}>
						<p className={styles.columnTitleText}>Price</p>
						<FilterIcon />
					</div>

					<div className={`${styles.columnTitle} ${styles.t4}`}>
						<p className={styles.columnTitleText}>Qty</p>
						<FilterIcon />
					</div>

					<div className={`${styles.columnTitle} ${styles.t5}`}>
						<p className={styles.columnTitleText}>Total</p>
						<FilterIcon />
					</div>

					<div className={`${styles.columnTitle} ${styles.lastChild}`}>
						<p className={styles.columnTitleText}>Date</p>
						<FilterIcon />
					</div>
				</div>
				{Array.from({ length: 100 }).map((_, i) => {
					return (
						<div className={styles.historyItem} key={i}>
							<div className={styles.t1}>
								<div className={styles.acc}>asdasdfasdfasdffa</div>
							</div>

							<div className={styles.t2}>
								<p className={styles.type} style={{ color: coin.type === 'sell' ? 'var(--red)' : 'var(--green)' }}>
									{coin.type}
								</p>
							</div>

							<div className={styles.t3}>
								<p className={styles.whiteText}>{coin.price}</p>
							</div>

							<div className={styles.t4}>
								<p className={styles.whiteText}>{coin.qty}</p>
							</div>

							<div className={styles.t5}>
								<p className={styles.whiteText}>{coin.qty}</p>
							</div>

							<div className={styles.t6}>
								<p className={`${styles.whiteText} ${styles.date}`}>{formatDateAgo(coin.date)}</p>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default DexTransactionsBar;

function formatDateAgo(time: number) {
	const diff = Date.now() - time;

	if (diff > 8.64e7) {
		return `${Math.floor(diff / 8.64e7)}d.`;
	}

	if (diff > 1000 * 60 * 60) {
		return `${Math.floor((diff / 1000) * 60 * 60)}h ${Math.floor(((diff - 1000 * 60 * 60) / 1000) * 60)}mm`;
	}

	return `${Math.floor(diff / 1000)}s ago`;
}
