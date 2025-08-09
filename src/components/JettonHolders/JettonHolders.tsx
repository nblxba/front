import React from 'react';
import styles from './JettonHolders.module.scss';
import { ScreenshotIcon } from '../Icons';
import type { IJettonHolders } from '../../pages/Dex/Dex';
import PieChartJettonHolders from './PieChartJettonHolders';
import { Address } from '@ton/ton';

interface Props {
	fullscreenButton: React.ReactNode;
	jettonHolders: IJettonHolders;
}

const JettonHolders: React.FC<Props> = ({ jettonHolders, fullscreenButton }) => {
	return (
		<div className={styles.wrapper}>
			<div className={styles.block}>
				<div className={styles.fullscreenBtn}>
					<ScreenshotIcon />
					{fullscreenButton}
				</div>

				<div className={styles.chartHeader}>
					<p className="semi-bold-dim-13">Total holders</p>
					<h3 className="bold-20">{jettonHolders.totalHolders}</h3>
				</div>
				<div className={styles.pieChart}>
					<PieChartJettonHolders />
				</div>
			</div>
			<div className={styles.holdersList}>
				<div className={styles.header}>
					<div className={styles.grid}>
						<div className={`${styles.gridItem} ${styles.t1}`}>
							<p className="bold-14">Holder</p>
						</div>
						<div className={`${styles.gridItem} ${styles.t2}`}>
							<p className="bold-14">Volume</p>
						</div>
						<div className={`${styles.gridItem} ${styles.t3}`}>
							<p className="bold-14">Value</p>
						</div>
					</div>
				</div>

				<div className={styles.list}>
					{jettonHolders.list.map((holder, index) => {
						const address = Address.parse(holder.address).toString({ bounceable: false });
						return (
							<div key={index} className={styles.grid}>
								<div className={`${styles.gridItem} ${styles.t1}`}>
									<p className="regular-14">
										{address.slice(0, 4)}...{address.slice(-4)}
									</p>
								</div>
								<div className={`${styles.gridItem} ${styles.t2}`}>
									<p className="regular-14">{holder.volume}%</p>
								</div>
								<div className={`${styles.gridItem} ${styles.t3}`}>
									<p className="regular-14">${new Intl.NumberFormat("ru").format(holder.usdValue)}</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default JettonHolders;
