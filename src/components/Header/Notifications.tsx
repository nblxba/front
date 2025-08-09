import React, { useState } from 'react';
import styles from './Header.module.scss';
import { AnimatePresence, motion } from 'motion/react';

const Notifications: React.FC = () => {
	const [isOpened, setIsOpened] = useState<boolean>(false);

	const handleToggleNotifications = () => {
		setIsOpened((prev) => !prev);
	};

	return (
		<div className={styles.notifications}>
			<button className={styles.notificationsButton} onClick={handleToggleNotifications}>
				<NotificationsIcon />
			</button>

			<AnimatePresence>
				{isOpened && (
					<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.notificationsWrapper}>
						No Notifications
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Notifications;

function NotificationsIcon() {
	return (
		<svg width="23" height="26" viewBox="0 0 23 26" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M11.5 1V3.47666" stroke="#E6E6E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
			<path
				d="M11.5 3.47656C7.15563 3.47656 3.625 6.80767 3.625 10.9065V18.3365C2.3125 18.3365 1 19.5748 1 20.8132H11.5M11.5 3.47656C15.8444 3.47656 19.375 6.80767 19.375 10.9065V18.3365C20.6875 18.3365 22 19.5748 22 20.8132H11.5"
				stroke="#E6E6E6"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M8.875 22.0518C8.875 23.4139 10.0562 24.5284 11.5 24.5284C12.9438 24.5284 14.125 23.4139 14.125 22.0518"
				stroke="#E6E6E6"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}
