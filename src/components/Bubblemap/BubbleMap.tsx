import React, { useState } from 'react';
import styles from './BubbleMap.module.scss';
import SimpleTabs from '../SimpleTabs/SimpleTabs';
import { ScreenshotIcon } from '../Icons';
import BubblemapCanvas from './BubblemapCanvas/BubblemapCanvas';
import { useAppSelector } from '../../redux/reduxStore';

interface Props {
	fullscreenButton?: React.ReactNode;
	page: 'indexator' | 'dex';
}

const tabs = ['Dust', 'DEX', 'CEX', 'TON', 'USDT'];

export type transformType = {
	x: number;
	y: number;
	k: number;
};

const BubbleMap: React.FC<Props> = ({ fullscreenButton, page }) => {
	const [pickedTab, setPickedTab] = useState<string>(tabs[0]);
	const currentAddress = useAppSelector((state) => (page === 'indexator' ? state.indexator.pickedAddress : state.dex.pickedAddress));

	return (
		<div className={styles.bubblemap}>
			<div className={styles.header}>
				<SimpleTabs list={tabs} picked={pickedTab} setPicked={setPickedTab} />
				<div className={styles.rs}>
					<ScreenshotIcon />
					{fullscreenButton}
				</div>
			</div>

			<div className={styles.wrapper}>
				<BubblemapCanvas address={currentAddress?.address || ''} />
			</div>
		</div>
	);
};

export default BubbleMap;
