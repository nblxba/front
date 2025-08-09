import React, { useState } from 'react';
import styles from './JettonInfo.module.scss';
import SimpleTabs from '../SimpleTabs/SimpleTabs';
import type { ICoin } from '../../pages/Dex/Dex';
import { ErrorIcon, OriginalIcon, WarningIcon } from '../Icons';

const tabs = ['Info', 'Socials', 'Dev', 'Dev socials'];

interface Props {
	coin: ICoin;
}

const JettonInfo: React.FC<Props> = ({ coin }) => {
	const [pickedTab, setPickedTab] = useState<string>(tabs[0]);
	return (
		<div className={styles.wrapper}>
			<div className={styles.tabs}>
				<SimpleTabs list={tabs} picked={pickedTab} setPicked={setPickedTab} />
			</div>

			<div className={styles.jettonInfo}>
				<div className={styles.block}>
					<div className={styles.original}>
						{coin.isOriginal && <OriginalIcon />}
						<p className={styles.originalText}>Original Coin</p>
						{coin.isOriginal && <OriginalIcon />}
					</div>
				</div>

				<div className={`${styles.block} ${styles.standarts}`} >
					<div className={styles.standart}>
						{coin.isStandartMaster ? <OriginalIcon width={19} height={19} /> : <WarningIcon width={19} height={19} />}
						<p className="regular-14">{coin.isStandartMaster ? 'Standart master' : 'Non-standart master'}</p>
					</div>

					<div className={styles.standart}>
						{coin.isStandartJetton ? <OriginalIcon width={19} height={19} /> : <WarningIcon width={19} height={19} />}
						<p className="regular-14">{coin.isStandartJetton ? 'Standart jetton' : 'Non-standart jetton'}</p>
					</div>

					<div className={styles.standart}>
						{coin.isRevoked ? <OriginalIcon width={19} height={19} /> : <WarningIcon width={19} height={19} />}
						<p className="regular-14">{coin.isRevoked ? 'Revoked' : 'Not revoked'}</p>
					</div>
					<div className={styles.dedust}>
						<h2 className={styles.dedustTitle}>DeDust.io</h2>
						<div className={styles.dedustInfoList}>
							<div className={styles.dedustItem}>
								<ErrorIcon size={19} />
								<p className="regular-14">Failed to check jetton</p>
							</div>
							<div className={styles.dedustItem}>
								<ErrorIcon size={19} />
								<p className="regular-14">Failed to check jetton</p>
							</div>{' '}
							<div className={styles.dedustItem}>
								<ErrorIcon size={19} />
								<p className="regular-14">Failed to check jetton</p>
							</div>
						</div>
					</div>

					<div className={styles.community}>
						<h2 className={styles.communityTitle}>Community trust</h2>
						<div className={styles.communityRates}>
							<span>{coin.communityTrust.likes}</span> / <span>{coin.communityTrust.dislikes}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default JettonInfo;
