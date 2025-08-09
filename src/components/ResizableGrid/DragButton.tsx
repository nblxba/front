import React, { type CSSProperties } from 'react';
import styles from './ResizableGrid.module.scss';

interface Props {
	onMouseDown?: (e: React.MouseEvent<HTMLDivElement>) => void;
	onTouchMove?: (e: React.TouchEvent<HTMLDivElement>) => void;
	isVertical?: boolean;
	ref: React.RefObject<HTMLDivElement | null>;
	style?: CSSProperties;
}

const DragButton: React.FC<Props> = ({ isVertical, onMouseDown, ref, onTouchMove, style }) => {
	return (
		<div style={style} className={isVertical ? styles.dragButtonWrapperVertical : styles.dragButtonWrapper}>
			<div className={isVertical ? styles.dragButtonVertical : styles.dragButton} ref={ref} onTouchMove={onTouchMove} onMouseDown={onMouseDown}>
				<Icon isVertical={isVertical} />
			</div>
		</div>
	);
};

export default DragButton;

function Icon({ isVertical }: { isVertical?: boolean }) {
	if (isVertical) {
		return (
			<svg width="8" height="22" viewBox="0 0 8 22" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M4.9375 20C4.9375 20.8297 5.44023 21.5 6.0625 21.5C6.68477 21.5 7.1875 20.8297 7.1875 20L7.1875 2C7.1875 1.17031 6.68476 0.5 6.0625 0.5C5.44023 0.5 4.9375 1.17031 4.9375 2L4.9375 20ZM0.4375 20C0.4375 20.8297 0.940234 21.5 1.5625 21.5C2.18477 21.5 2.6875 20.8297 2.6875 20L2.6875 2C2.6875 1.17031 2.18476 0.5 1.5625 0.5C0.940233 0.5 0.437499 1.17031 0.437499 2L0.4375 20Z"
					fill="#05080E"
				/>
			</svg>
		);
	} else {
		return (
			<svg width="22" height="8" viewBox="0 0 22 8" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M20 3.0625C20.8297 3.0625 21.5 2.55977 21.5 1.9375C21.5 1.31523 20.8297 0.8125 20 0.8125L2 0.812502C1.17031 0.812502 0.499999 1.31524 0.5 1.9375C0.5 2.55977 1.17031 3.0625 2 3.0625L20 3.0625ZM20 7.5625C20.8297 7.5625 21.5 7.05977 21.5 6.4375C21.5 5.81523 20.8297 5.3125 20 5.3125L2 5.3125C1.17031 5.3125 0.5 5.81524 0.5 6.4375C0.5 7.05977 1.17031 7.5625 2 7.5625L20 7.5625Z"
					fill="#05080E"
				/>
			</svg>
		);
	}
}
