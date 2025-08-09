import React, { useEffect, useRef, useState } from 'react';
import styles from './Timeline.module.scss';
import { motion } from 'motion/react';
import { timelineData } from './data';
import Candle from './Candle';

interface Props {
	page: 'indexator' | 'dex';
}

const Timeline: React.FC<Props> = () => {
	const timelineRef = useRef<HTMLDivElement | null>(null);
	const timelineRefInner = useRef<HTMLDivElement | null>(null);

	const [startButtonPos, setStartButtonPos] = useState<{ x: number }>({ x: 0 });
	const [endButtonPos, setEndButtonPos] = useState<{ x: number }>({ x: 0 });
	// const [timelinePos, setTimelinePos] = useState<{ x: number }>({ x: 0 });

	// const [timelineWidth, setTimeineWidth] = useState<number>(0);

	const handleDragStartButton = (_: any, info: any) => {
		setStartButtonPos({ x: info.point.x });
	};

	const handleDragEndButton = (_: any, info: any) => {
		setEndButtonPos({ x: info.point.x });
	};

	const maxLogValue = Math.max(...timelineData.map((d) => Math.log10(d.value + 1)));

	// const handleDragTimeline = (_: any, info: any) => {
	// 	setTimelinePos({ x: info.point.x });
	// };

	useEffect(() => {
		if (!timelineRefInner.current) return;
		// setTimeineWidth(timelineRefInner.current.offsetWidth);
	}, [timelineRefInner]);

	return (
		<motion.div className={styles.timelineWrapper} ref={timelineRef}>
			<motion.div
				dragConstraints={timelineRef}
				style={{ x: startButtonPos.x }}
				drag="x"
				onDrag={handleDragStartButton}
				className={styles.startButton}
				dragElastic={0}
				dragMomentum={false}
			/>

			<motion.div className={styles.timeline}>
				<motion.div
					ref={timelineRefInner}
					dragConstraints={{ right: 0, left: -timelineRefInner.current?.offsetWidth! + timelineRef.current?.clientWidth! }}
					drag="x"
					className={styles.timelineData}
				>
					{timelineData.map((t, i) => (
						<Candle date={t.date} value={t.value} maxLogValue={maxLogValue} key={i} />
					))}
				</motion.div>
			</motion.div>

			<motion.div
				dragConstraints={timelineRef}
				style={{ x: endButtonPos.x }}
				drag="x"
				onDrag={handleDragEndButton}
				className={styles.endButton}
				dragElastic={0}
				dragMomentum={false}
			/>

			<div className={styles.dateRange}>
				<p>25 Jan, 2022</p> - <p>15 Mar, 2025</p>
			</div>
		</motion.div>
	);
};

export default Timeline;
