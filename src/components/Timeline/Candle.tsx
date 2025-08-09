import React from 'react';
import styles from './Timeline.module.scss';
import { motion } from 'motion/react';

interface Props {
	date: string;
	value: number;
	maxLogValue: number;
}

const Candle: React.FC<Props> = React.memo(({ date, value, maxLogValue }) => {
	const logValue = Math.log10(value + 0.1);
	const height = (logValue / maxLogValue) * 35;

	return (
		<motion.div className={styles.candle}>
			<div className={styles.volumeItem} style={{ height }}></div>
			{date.split('-')[2] === '01' && <div className={styles.monthLine}></div>}
		</motion.div>
	);
});

export default Candle;
