import React, { useRef } from 'react';
import styles from './WalletStats.module.scss';
import type { IAsset } from '../../redux/slice/indexatorSlice';

interface Props {
	assets: IAsset[];
}

const Assets: React.FC<Props> = ({ assets }) => {
	const ref = useRef<HTMLDivElement | null>(null);

	return (
		<div className={styles.list}>
			<div className={styles.listHeader}>
				<div className={styles.assetGrid}>
					<div className={styles.assetName}>
						<p className={styles.text}>Token</p>
					</div>

					<div className={styles.marketCap}>
						<p className={styles.text}>MC</p>
					</div>

					<div className={styles.price}>
						<p className={styles.text}>Price</p>
					</div>

					<div className={styles.markers}>
						<p className={styles.text}>Info</p>
					</div>

					<div className={styles.balance}>
						<p className={styles.text}>Balance</p>
					</div>

					<div className={styles.value}>
						<p className={styles.text}>Value</p>
					</div>
				</div>
			</div>

			<div className={styles.listView} ref={ref}>
				<div className={styles.listWrapper}>
					{assets.map((asset, index) => (
						<div className={styles.assetGrid} key={index}>
							<div className={styles.assetName}>
								<img src={asset.image} alt="" className={styles.img} />
								<p className={styles.text}>{asset.asset}</p>
							</div>

							<div className={styles.marketCap}>
								<p className={styles.text}>{asset.mCap}</p>
							</div>

							<div className={styles.price}>
								<p className={styles.text}>${new Intl.NumberFormat('ru-RU').format(asset.price)}</p>
							</div>

							<div className={styles.markers}>
								<p className={styles.text}>{asset.markers.join(' ')}</p>
							</div>

							<div className={styles.balance}>
								<p className={styles.text}>{new Intl.NumberFormat('ru-RU').format(asset.amount)} </p>
								<span>{asset.symbol}</span>
							</div>

							<div className={styles.value}>
								<p className={styles.text}>${new Intl.NumberFormat('ru-RU').format(Number((asset.amount * asset.price).toFixed(0)))}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Assets;
