import { memo } from 'react';
import type { ForceNodeData } from './BubblemapCanvas/BubblemapCanvas';

import stonfiImage from '/stonfi.logo.png';
import dedustImage from '/dedust.logo.png';

const DEX_IMAGES: Record<string, string> = {
	stonfi: stonfiImage,
	dedust: dedustImage,
};

interface Props {
	data: ForceNodeData;
	jettonImages: string[];
	isCenter: boolean;
}

const bubbleRadius = 40;

export const Node = memo(({ data, jettonImages, isCenter }: Props) => {
	const { address, totalIn, totalOut, dex } = data;
	const displayAddress = `${address.slice(0, 3)}..${address.slice(-3)}`;
	const totalValue = (totalIn + totalOut).toFixed(2);
	const dexImage = DEX_IMAGES[dex ?? ''] ?? DEX_IMAGES.unknown;

	return (
		<>
			<circle r={bubbleRadius} fill={'var(--main-highlight)'} stroke="var(--main-hover)" strokeWidth="2" />
			<clipPath id={`clip-${address}`}>
				<circle r={bubbleRadius} />
			</clipPath>
			{!isCenter && (
				<image
					href={dexImage}
					x={-bubbleRadius}
					y={-bubbleRadius}
					width={bubbleRadius * 2}
					height={bubbleRadius * 2}
					clipPath={`url(#clip-${address})`}
					preserveAspectRatio="xMidYMid slice"
				/>
			)}
			{!isCenter &&
				jettonImages.slice(0, 3).map((image, i, arr) => {
					const angle = (2 * Math.PI * i) / arr.length;
					const x = Math.cos(angle) * (bubbleRadius + 15);
					const y = Math.sin(angle) * (bubbleRadius + 15);
					return (
						<g key={i}>
							<clipPath id={`clip-jetton-${address}-${i}`}>
								<circle cx={x} cy={y} r={8} />
							</clipPath>
							<image
								href={image}
								x={x - 8}
								y={y - 8}
								width={16}
								height={16}
								clipPath={`url(#clip-jetton-${address}-${i})`}
								preserveAspectRatio="xMidYMid slice"
							/>
						</g>
					);
				})}
			{!isCenter && (
				<>
					<text dy="-3" textAnchor="middle" fill="white" fontSize="10px" fontFamily="monospace">
						{displayAddress}
					</text>
					<text dy="12" textAnchor="middle" fill="white" fontSize="12px" fontFamily="monospace" fontWeight="bold">
						{totalValue}
					</text>
				</>
			)}
		</>
	);
});
Node.displayName = 'Node';
