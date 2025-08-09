import React, { useEffect, useRef, useState } from 'react';
import styles from './ResizableGrid.module.scss';
import DragButton from './DragButton';
import { horizontalResize, verticalResize } from './Resizable.utils.ts';
import { FullscreenIcon } from '../Icons.tsx';

type ChildRenderer = React.ReactNode | ((ctx: { fullscreenButton: React.ReactNode }) => React.ReactNode);

interface Props {
	topLeftChildren: React.ReactNode;
	topRightChildren: ChildRenderer;
	bottomLeftChildren: ChildRenderer;
	bottomRightChildren: ChildRenderer;
	localStorageKeys: {
		fullscreenInfoKey: string;
		columnsWidthKey: string;
		leftColumnKey: string;
		rightColumnKey: string;
	};
}

const ResizableGrid: React.FC<Props> = (props) => {
	const tlRef = useRef<HTMLDivElement | null>(null);
	const trRef = useRef<HTMLDivElement | null>(null);
	const blRef = useRef<HTMLDivElement | null>(null);
	const brRef = useRef<HTMLDivElement | null>(null);
	const mainRef = useRef<HTMLDivElement | null>(null);
	const leftColumnRef = useRef<HTMLDivElement | null>(null);
	const rightColumnRef = useRef<HTMLDivElement | null>(null);
	const centralDragRef = useRef<HTMLDivElement | null>(null);
	const leftDragRef = useRef<HTMLDivElement | null>(null);
	const rightDragRef = useRef<HTMLDivElement | null>(null);

	const centralDraggingRef = useRef<boolean>(false);
	const leftDraggingRef = useRef<boolean>(false);
	const rightDraggingRef = useRef<boolean>(false);

	const [f, sf] = useState<boolean[]>(JSON.parse(localStorage.getItem(props.localStorageKeys.fullscreenInfoKey) || 'null') || [false, false, false]);
	const [widths, setWidths] = useState<number[]>(JSON.parse(localStorage.getItem(props.localStorageKeys.columnsWidthKey) || 'null') || [25, 75]);
	const [leftHeights, setLeftHeights] = useState<number[]>(JSON.parse(localStorage.getItem(props.localStorageKeys.leftColumnKey) || 'null') || [30, 70]);
	const [rightHeights, setRightHeights] = useState<number[]>(JSON.parse(localStorage.getItem(props.localStorageKeys.rightColumnKey) || 'null') || [50, 50]);

	const handleSetFullscreen = (index: number) => {
		if (f[index]) {
			sf([false, false, false]);
		} else {
			sf((prev) => prev.map((_, i) => (i === index ? true : false)));
		}
	};

	useEffect(() => {
		localStorage.setItem('indexatorFullscreenInfo', JSON.stringify(f));
	}, [f]);

	const handleResizeColumns = (e: MouseEvent | TouchEvent) => {
		const newWidths = horizontalResize(e, mainRef, centralDraggingRef, props.localStorageKeys.columnsWidthKey);
		if (newWidths) {
			setWidths(newWidths);
		}
	};

	const handleResizeLeftColumn = (e: MouseEvent | TouchEvent) => {
		const newLeftHeights = verticalResize(e, leftColumnRef, leftDraggingRef, props.localStorageKeys.leftColumnKey);
		if (newLeftHeights) {
			setLeftHeights(newLeftHeights);
		}
	};

	const handleResizeRightColumn = (e: MouseEvent | TouchEvent) => {
		const newRightHeights = verticalResize(e, rightColumnRef, rightDraggingRef, props.localStorageKeys.rightColumnKey);
		if (newRightHeights) {
			setRightHeights(newRightHeights);
		}
	};

	const handleMouseUp = () => {
		leftDraggingRef.current = false;
		centralDraggingRef.current = false;
		rightDraggingRef.current = false;
	};

	const handleMouseDown = (ref: React.RefObject<boolean>) => {
		ref.current = true;
	};

	useEffect(() => {
		document.addEventListener('mousemove', handleResizeColumns);
		document.addEventListener('mousemove', handleResizeLeftColumn);
		document.addEventListener('mousemove', handleResizeRightColumn);
		document.addEventListener('touchmove', handleResizeColumns);
		document.addEventListener('touchmove', handleResizeLeftColumn);
		document.addEventListener('touchmove', handleResizeRightColumn);
		document.addEventListener('mouseup', handleMouseUp);
		document.addEventListener('touchend', handleMouseUp);
		return () => {
			document.removeEventListener('mousemove', handleResizeColumns);
			document.removeEventListener('mousemove', handleResizeLeftColumn);
			document.removeEventListener('mousemove', handleResizeRightColumn);
			document.removeEventListener('touchmove', handleResizeColumns);
			document.removeEventListener('touchmove', handleResizeLeftColumn);
			document.removeEventListener('touchmove', handleResizeRightColumn);
			document.removeEventListener('mouseup', handleMouseUp);
			document.removeEventListener('touchend', handleMouseUp);
		};
	}, []);

	return (
		<div className={styles.resizableGrid} ref={mainRef}>
			<div className={styles.column} ref={leftColumnRef} style={{ opacity: widths[0] > 5 ? 1 : 0, width: `${widths[0]}%` }}>
				<div className={styles.children} ref={tlRef} style={{ height: `${leftHeights[0]}%` }}>
					{props.topLeftChildren}
				</div>
				<DragButton
					style={{ display: widths[0] === 0 ? 'none' : 'flex' }}
					onTouchMove={() => handleMouseDown(leftDraggingRef)}
					onMouseDown={() => handleMouseDown(leftDraggingRef)}
					ref={leftDragRef}
				/>
				<div className={styles.children} ref={blRef} style={{ height: `${leftHeights[1]}%` }}>
					<div className={f[0] ? styles.childrenInnerFullscreen : styles.childrenInner}>
						{typeof props.bottomLeftChildren === 'function'
							? props.bottomLeftChildren({ fullscreenButton: <FullscreenIcon isFull={f[0]} onClick={() => handleSetFullscreen(0)} /> })
							: props.bottomLeftChildren}
					</div>
				</div>
			</div>

			<DragButton
				onTouchMove={() => handleMouseDown(centralDraggingRef)}
				isVertical
				onMouseDown={() => handleMouseDown(centralDraggingRef)}
				ref={centralDragRef}
			/>

			<div className={styles.column} ref={rightColumnRef} style={{ opacity: widths[1] > 5 ? 1 : 0, width: `${widths[1]}%` }}>
				<div className={styles.children} ref={trRef} style={{ height: `${rightHeights[0]}%` }}>
					<div className={f[1] ? styles.childrenInnerFullscreen : styles.childrenInner}>
						{typeof props.topRightChildren === 'function'
							? props.topRightChildren({ fullscreenButton: <FullscreenIcon isFull={f[1]} onClick={() => handleSetFullscreen(1)} /> })
							: props.topRightChildren}
					</div>
				</div>
				<DragButton
					style={{ display: widths[1] === 0 ? 'none' : 'flex' }}
					onTouchMove={() => handleMouseDown(rightDraggingRef)}
					onMouseDown={() => handleMouseDown(rightDraggingRef)}
					ref={rightDragRef}
				/>
				<div className={styles.children} ref={brRef} style={{ height: `${rightHeights[1]}%` }}>
					<div className={f[2] ? styles.childrenInnerFullscreen : styles.childrenInner}>
						{typeof props.bottomRightChildren === 'function'
							? props.bottomRightChildren({ fullscreenButton: <FullscreenIcon isFull={f[2]} onClick={() => handleSetFullscreen(2)} /> })
							: props.bottomRightChildren}
					</div>
				</div>
			</div>
		</div>
	);
};

export default ResizableGrid;
