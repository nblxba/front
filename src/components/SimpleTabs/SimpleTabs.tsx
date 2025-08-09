import React from 'react';
import styles from './SimpleTabs.module.scss';

interface Props {
	list: string[];
	picked: string;
	setPicked: React.Dispatch<React.SetStateAction<string>>;
}

const SimpleTabs: React.FC<Props> = ({ list, picked, setPicked }) => {
	return (
		<div className={styles.tabs}>
			{list.map((tabName, i) => (
				<button key={i} onClick={() => setPicked(tabName)} className={picked === tabName ? styles.pickedTab : styles.tab}>
					{tabName}
				</button>
			))}
		</div>
	);
};

export default SimpleTabs;
