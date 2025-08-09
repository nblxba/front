import React, { useEffect, useState } from 'react';
import styles from './SidebarMenu.module.scss';
import Logo from '../../icons/Logo';
import { AnimatePresence } from 'motion/react';
import sidebarMenuData from './sidebarMenuData';
import SidebarMenuItem from './SidebarMenuItem';
import { HideMenuIcon } from './sidebarMenuIcons';
import { motion } from 'motion/react';

const SidebarMenu: React.FC = () => {
	const [isHided, setIsHided] = useState<boolean>(!!localStorage.getItem('sidebarMenuHided') || true);
	const [current, setCurrent] = useState<string>('indexator');

	const handleHideMenu = () => {
		setIsHided((prev) => !prev);
	};

	useEffect(() => {
		setIsHided(true)
	}, [current])

	return (
		<AnimatePresence>
			<div className={styles.sidebarbg}>
				<motion.div className={isHided ? styles.sidebarMenuHided : styles.sidebarMenu}>
					<Logo />

					<div className={styles.menuItem} onClick={handleHideMenu}>
						<HideMenuIcon />
					</div>

					{sidebarMenuData.map((item, index) => (
						<SidebarMenuItem item={item} key={index} isHided={isHided} current={current} setCurrent={setCurrent} />
					))}
				</motion.div>
			</div>
		</AnimatePresence>
	);
};

export default SidebarMenu;
