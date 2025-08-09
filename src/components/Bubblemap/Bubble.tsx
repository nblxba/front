import React from 'react';
import type { ForceNodeData } from './BubblemapCanvas/BubblemapCanvas';

interface BubbleProps {
	data: ForceNodeData;
	jettonImages: string;
	isCentral: boolean;
	radius: number;
}

const baseRadius = 30;

const Bubble: React.FC<BubbleProps> = React.memo((props) => {
	return (
		<>
			<circle r={baseRadius * props.radius} fill="var(--main-highlight)" stroke="var(--main-hover)" strokeWidth={2} />
			<clipPath id={`clip-${props.data.address}`}>
				<circle r={baseRadius} />
			</clipPath>

			
		</>
	);
});

export default Bubble;
