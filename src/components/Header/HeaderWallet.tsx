import React, { useState } from 'react';
import styles from './Header.module.scss';
import { useTonConnectUI, useTonWallet } from '@tonconnect/ui-react';
import { AnimatePresence, motion } from 'motion/react';
import { AccountDisconnectIcon, AccountProfileIcon } from '../Icons';
import { useNavigate } from 'react-router-dom';
import { Address } from '@ton/ton';

const HeaderWallet: React.FC = () => {
	const wallet = useTonWallet();
	const [tc] = useTonConnectUI();
	const navigate = useNavigate();

	const [menuOpened, setMenuOpened] = useState<boolean>(false);

	const handleConnect = () => {
		if (!wallet) {
			tc.openModal();
		}
	};

	const handleToggleMenu = () => {
		setMenuOpened((prev) => !prev);
	};

	const handleNavigateToProfile = () => {
		handleToggleMenu();
		navigate('/profile');
	};

	const handleDisconnect = () => {
		handleToggleMenu();
		tc.disconnect();
	};

	if (wallet) {
		return (
			<div className={styles.walletWrapper}>
				<div className={styles.connected} onClick={handleToggleMenu}>
					<div className={styles.accountImage}>
						{
							// <img src="" alt="" />
						}
					</div>
					<div className={styles.accountName}>
						{Address.parse(wallet.account.address).toString({ bounceable: false }).slice(0, 4)}...
						{Address.parse(wallet.account.address).toString({ bounceable: false }).slice(-5)}
					</div>

					<div className={menuOpened ? styles.accountChevronOpened : styles.accountChevron}>
						<AccountChevron />
					</div>
				</div>
				<AnimatePresence>
					{menuOpened && (
						<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.accountMenu}>
							<div className={styles.accountItem} onClick={handleNavigateToProfile}>
								<div className={styles.hoverer} />
								<div className={styles.accountIcon}>
									<AccountProfileIcon />
								</div>
								Profile
							</div>

							<div className={styles.accountDisconnect} onClick={handleDisconnect}>
								<div className={styles.hoverer} />
								<div className={styles.accountIcon}>
									<AccountDisconnectIcon />
								</div>
								Disconnect
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		);
	} else {
		return (
			<div className={styles.walletWrapper}>
				<motion.div
					whileTap={{ scale: 0.95 }}
					whileHover={{ background: 'var(--main-hover)', transition: { duration: 0.2 } }}
					className={styles.connect}
					onClick={handleConnect}
				>
					Connect wallet
				</motion.div>
			</div>
		);
	}
};

export default HeaderWallet;

function AccountChevron() {
	return (
		<svg width="7" height="13" viewBox="0 0 7 13" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M0.805547 11.8478C0.462757 11.4499 0.462756 10.8611 0.805547 10.4632L3.28444 7.58593C3.93082 6.83568 3.93081 5.72536 3.28444 4.9751L0.805546 2.09781C0.462756 1.69993 0.462756 1.1111 0.805547 0.713221C1.22868 0.22208 1.98953 0.22208 2.41267 0.71322L6.08444 4.9751C6.73081 5.72536 6.73082 6.83568 6.08444 7.58594L2.41267 11.8478C1.98953 12.339 1.22868 12.339 0.805547 11.8478Z"
				fill="#E6E6E6"
			/>
		</svg>
	);
}
