import React, { useState } from 'react';
import styles from './Header.module.scss';
import tonAssetImage from '/ton-asset-image.webp';
import { ChevronIcon } from '../Icons';
import { AnimatePresence, motion } from 'motion/react';

interface IAsset {
	image: string;
	title: string;
}
const assetsList = [
	{
		image: tonAssetImage,
		title: 'TON',
	},

	{
		image: tonAssetImage,
		title: 'BNB Chain',
	},

	{
		image: tonAssetImage,
		title: 'ETH',
	},
];

const Assets: React.FC = () => {
	const [listOpened, setListOpened] = useState<boolean>(false);
	const [currentAsset, setCurrentAsset] = useState<IAsset>(assetsList[0]);

	const handleToggleList = () => {
		setListOpened((prev) => !prev);
	};

	const handlePickAsset = (asset: IAsset) => {
		handleToggleList();
		setCurrentAsset(asset);
	};
	return (
		<div className={styles.assetWrapper}>
			<div className={styles.asset} onClick={handleToggleList}>
				<div className={styles.assetImage}>
					<img src={currentAsset.image} alt="" />
				</div>

				<p className={styles.assetName}>{currentAsset.title}</p>

				<div className={styles.chevron} style={{ transform: listOpened ? 'translateY(-50%) rotate(180deg)' : 'translateY(-50%)' }}>
					<ChevronIcon />
				</div>
			</div>
			<AnimatePresence>
				{listOpened && (
					<motion.div
						initial={{ opacity: 0, right: -10 }}
						animate={{ opacity: 1, right: 0 }}
						exit={{ opacity: 0, right: 10 }}
						className={styles.assetList}
					>
						{assetsList.map((asset, index) => {
							return (
								<div className={styles.asset} key={index} onClick={() => handlePickAsset(asset)}>
									<div className={styles.assetImage}>
										<img src={tonAssetImage} alt="" />
									</div>

									<p className={styles.assetName}>{asset.title}</p>
								</div>
							);
						})}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Assets;
