import React from 'react';
import styles from './Header.module.scss';
import Search from './Search';
import Assets from './Assets';
import Lang from './Lang';
import Notifications from './Notifications';
import HeaderWallet from './HeaderWallet';
import ThemeSwitcher from '../ThemeSwithcer/ThemeSwitcher';

const Header: React.FC = () => {
	
	return (
		<div className={styles.header}>
			<div className={styles.leftside}>
				<Search />
				<Assets />
			</div>

			<div className={styles.rightside}>
				<ThemeSwitcher />
				<Notifications />
				<HeaderWallet />
				<Lang />
			</div>
		</div>
	);
};

export default Header;
