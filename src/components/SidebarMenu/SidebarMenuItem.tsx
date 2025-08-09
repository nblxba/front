import React, { useEffect, useState } from 'react';
import styles from './SidebarMenu.module.scss';
import type { IMenuItem } from './sidebarMenuData';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

interface Props {
	item: IMenuItem;
	isHided: boolean;
	current: string;
	setCurrent: React.Dispatch<React.SetStateAction<string>>;
}

const SidebarMenuItem: React.FC<Props> = ({ item, isHided, current, setCurrent }) => {
	const [isCurrent, setIsCurrent] = useState<boolean>(false);
	const navigate = useNavigate();

	useEffect(() => {
		if (current === item.title.toLowerCase()) {
			setIsCurrent(true);
		} else {
			setIsCurrent(false);
		}
	}, [current]);

	const handlePickSection = () => {
		if (item.link) {
			navigate(item.link);
		}
		setCurrent(item.title.toLowerCase());
	};

	return (
		<div className={styles.menuItem} onClick={handlePickSection}>
			<div className={styles.itemWrapper} style={{ marginLeft: !isHided && isCurrent ? 15 : 0 }}>
				<AnimatePresence>
					{isCurrent && !isHided && (
						<motion.div
							initial={{ opacity: 0, left: -15 }}
							animate={{ opacity: 1, left: -15 }}
							exit={{ opacity: 0, left: -15 }}
							transition={{ duration: 0.2 }}
							className={styles.line}
						/>
					)}
				</AnimatePresence>
				<div className={styles.icon}>{item.icon}</div>
				<AnimatePresence>
					{!isHided && (
						<motion.div
							exit={{ opacity: 0, left: -10, transition: { delay: 0 } }}
							initial={{ opacity: 0, left: -10 }}
							transition={{ delay: 0.2 }}
							animate={{ opacity: 1, left: 0 }}
							className={styles.itemInner}
						>
							<p className={styles.text}>{item.title}</p>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
};

export default SidebarMenuItem;
