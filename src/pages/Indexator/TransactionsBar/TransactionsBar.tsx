import React, { useEffect, useRef, useState } from 'react';
import styles from './TransactionsBar.module.scss';
import { FilterIcon, FullscreenIcon } from '../../../components/Icons';
import TransactionItem, { formatDate } from './TransactionItem';
import { useAppDispatch, useAppSelector } from '../../../redux/reduxStore';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { setTransactions } from '../../../redux/slice/indexatorSlice';
import Copy from '../../../components/Copy/Copy';

interface Props {
	isFull: boolean;
	setIsFull: React.Dispatch<React.SetStateAction<boolean>>;
}

const TransactionsBar: React.FC<Props> = ({ isFull, setIsFull }) => {
	const addressInfoRef = useRef<HTMLDivElement | null>(null);
	const [addressInfoHeight, setAddressInfoHeight] = useState<number>(0);
	const filteredTransactions = useAppSelector((state) => state.indexator.filteredTransactions);
	const pickedAddress = useAppSelector((state) => state.indexator.pickedAddress);
	const dispatch = useAppDispatch();

	const {} = useQuery({
		queryKey: ['indexatorTransactionsBar', pickedAddress],
		queryFn: async () => {
			const { data } = await axios.get('http://localhost:3000/transactions', {
				params: {
					address: pickedAddress?.address,
				},
			});
			console.log(data)
			dispatch(setTransactions({ transactions: data.transactions }));
			return data;
		},
		enabled: !!pickedAddress,
	});

	useEffect(() => {
		if (!addressInfoRef.current) return;
		setAddressInfoHeight(addressInfoRef.current.clientHeight);
	}, []);

	return (
		<div className={isFull ? styles.txBarFull : styles.txBar}>
			<div className={styles.topside} ref={addressInfoRef}>
				<div className={styles.addressInfo}>
					{pickedAddress && pickedAddress.name && (
						<div className={styles.info}>
							<p className="bold-16">Name:</p>
							{pickedAddress && <div className="regular-16">{pickedAddress.name}</div>}
						</div>
					)}

					<div className={styles.info}>
						<p className="bold-16">Address:</p>
						{pickedAddress && pickedAddress.address && (
							<p className={`regular-dim-12 ${styles.addressText}`}>
								{pickedAddress.address.slice(0, 6)}...{pickedAddress.address.slice(-5)}
								<Copy toCopy={pickedAddress.address} />
							</p>
						)}
					</div>

					<div className={styles.info}>
						<p className="bold-16">Balance:</p>
						{pickedAddress && <p className={`regular-dim-12 ${styles.addressText}`}>{pickedAddress.balance}</p>}
					</div>

					<div className={styles.info}>
						<p className="bold-16">Created at:</p>
						{pickedAddress && <p className={`regular-dim-12 ${styles.addressText}`}>{formatDate(Date.now())}</p>}
					</div>
				</div>
				<div className={styles.fullBtn}>
					<FullscreenIcon onClick={() => setIsFull((prev) => !prev)} isFull={isFull} />
				</div>
			</div>

			<div className={styles.transactions} style={{ height: `calc(100% - ${addressInfoHeight}px - 24px)` }}>
				<TableHeader isFull={isFull} />
				<div className={styles.listWrapper}>
					<div className={styles.list}>
						{filteredTransactions.map((tx, index) => (
							<TransactionItem isFull={isFull} tx={tx} key={index} />
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default TransactionsBar;

function TableHeader({ isFull }: { isFull: boolean }) {
	return (
		<div className={styles.tableHeader}>
			<div className={isFull ? styles.gridFull : styles.grid}>
				<FilterIcon size={19} />
				<div className={styles.gridItem}>
					<div style={{ display: 'flex', gap: 5 }}>
						<p className="bold-14">Address</p>
						<FilterIcon />
					</div>
				</div>

				<div className={styles.gridItem}>
					<div style={{ display: 'flex', gap: 5 }}>
						<p className="bold-14">Date</p>
						<FilterIcon />
					</div>
				</div>
				{isFull && (
					<>
						<div className={styles.gridItem}>
							<div style={{ display: 'flex', gap: 5 }}>
								<p className="bold-14">Memo</p>
								<FilterIcon />
							</div>
						</div>

						<div className={styles.gridItem}>
							<div style={{ display: 'flex', gap: 5 }}>
								<p className="bold-14">Opp</p>
								<FilterIcon />
							</div>
						</div>

						<div className={styles.gridItem}>
							<div style={{ display: 'flex', gap: 5 }}>
								<p className="bold-14">Value</p>
								<FilterIcon />
							</div>
						</div>
					</>
				)}

				<div className={styles.gridItem} style={{ justifyContent: 'flex-end' }}>
					<div style={{ display: 'flex', gap: 5 }}>
						<p className="bold-14">Qty</p>
						<FilterIcon />
					</div>
				</div>
			</div>
		</div>
	);
}
