import React, { useEffect, useRef, useState } from 'react';
import { forceCollide, forceLink, forceManyBody, forceSimulation, type Simulation, type SimulationNodeDatum } from 'd3-force';
import { useDrag } from '@use-gesture/react';
import { Node } from '../Node';
import { Edge } from '../Edge';
import styles from './BubblemapCanvas.module.scss';
import { useAccountConnections } from '../utils/hooks';

export type AccountConnection = {
	address: string;
	dex: string | null;
	totalIn: number;
	totalOut: number;
	jettonImages: string[];
	name?: string;
};

export interface EdgeData {
	address: string; // The address of the non-center node
	direction: 'in' | 'out'; // Direction relative to center node
	value: number;
}

export type ForceNodeData = AccountConnection & {
	id: string;
	x?: number;
	y?: number;
	vx?: number;
	vy?: number;
	fx?: number | null;
	fy?: number | null;
	index?: number;
};

interface Props {
	address: string;
}

const BubblemapCanvas: React.FC<Props> = ({ address }) => {
	const connections = useAccountConnections(address);
	const [forceNodes, setForceNodes] = useState<ForceNodeData[]>([]);
	const [graphEdges, setGraphEdges] = useState<EdgeData[]>([]);
	const [transform, setTransform] = useState({ x: 0, y: 0, k: 0.3 });
	const simulationRef = useRef<Simulation<SimulationNodeDatum, undefined> | null>(null);
	const nodesRef = useRef<ForceNodeData[]>([]);
	const svgRef = useRef<SVGSVGElement>(null);
	const pinchStartRef = useRef<{ dist: number; centerX: number; centerY: number } | null>(null);
	const [nodeDragging, setNodeDragging] = useState(false);

	const nodeDragBind = useDrag(
		({ first, last, delta: [dx, dy], args }) => {
			const [index] = args as [number];

			const node = nodesRef.current[index];
			if (!node || !forceNodes[index]) {
				return;
			}
			simulationRef.current?.alpha(0.1).alphaTarget(0).restart();
			if (first) {
				setNodeDragging(true);
				node.fy = node.y;
				node.fx = node.x;
			}
			if (last) {
				setNodeDragging(false);
				return;
			}
			node.fx = node.fx! + dx / transform.k;
			node.fy = node.fy! + dy / transform.k;
		},
		{ pointer: { touch: true } },
	);

	const bindPan = useDrag(
		({ first, active, movement: [mx, my], memo: untypedMemo }) => {
			if (nodeDragging) return;
			let memo = untypedMemo as { x: number; y: number };

			if (first) {
				memo = { x: transform.x, y: transform.y };
			}
			if (active) {
				setTransform((t) => ({
					...t,
					x: (memo?.x ?? 0) + mx,
					y: (memo?.y ?? 0) + my,
				}));
			}
			return memo;
		},
		{
			from: () => [0, 0],
			filterTaps: true,
			pointer: { touch: true },
		},
	);

	useEffect(() => {
		const simulation = forceSimulation()
			.force('charge', forceManyBody().strength(0).theta(0.9))
			.force('collide', forceCollide().radius(60).strength(1).iterations(15))
			.force('link', forceLink().strength(0.2).distance(250).iterations(15))
			.alphaDecay(0.05)
			.alpha(1);

		const rect = svgRef.current?.getBoundingClientRect();
		if (!rect) return;

		const centerX = rect ? rect.width / 3 : 0;
		const centerY = rect ? rect.height / 2 : 0;

		const nodeCount = connections.length - 1;
		const collisionRadius = 100;

		// Calculate spacing based on collision radius
		const minDistanceFromCenter = collisionRadius * 2; // Two collision radiuses from center
		const nodePadding = collisionRadius * 1.2; // 20% more than collision radius for spacing between nodes

		// Calculate optimal radius based on number of nodes and spacing
		const circumference = nodeCount * (collisionRadius * 2 + nodePadding); // Each node needs space for itself plus padding
		const radius = Math.max(minDistanceFromCenter, circumference / (2 * Math.PI));

		const centerNode = {
			address: address,
			dex: null,
			totalIn: 0,
			totalOut: 0,
			jettonImages: [],
		};

		const simulationNodes = connections.map((node, index, array) => {
			const actualIndex = index > 0 ? index - 1 : 0;
			const angle = (2 * Math.PI * actualIndex) / (array.length - 1);
			const x = centerX + radius * Math.cos(angle);
			const y = centerY + radius * Math.sin(angle);
			return {
				...node,
				id: node.address,
				x: x,
				y: y,
				fx: null,
				fy: null,
			};
		});

		const centerNodeSimulation = {
			...centerNode,
			id: address,
			x: centerX,
			y: centerY,
			fx: centerX,
			fy: centerY,
		};

		const edges = connections.map(
			(conn) =>
				({
					address: conn.address,
					direction: conn.totalIn >= conn.totalOut ? 'in' : 'out',
					value: conn.totalOut + conn.totalIn,
				} as const),
		);
		// Convert our edges to D3's expected format
		const simulationLinks = edges.map((edge) => ({
			source: edge.direction === 'in' ? edge.address : address,
			target: edge.direction === 'in' ? address : edge.address,
			value: edge.value,
		}));

		nodesRef.current = [...simulationNodes, centerNodeSimulation];
		setForceNodes(nodesRef.current);
		setGraphEdges(edges);

		simulation.nodes(nodesRef.current);

		// Add link force after converting edges
		simulation.force(
			'link',
			forceLink<ForceNodeData, { source: string; target: string; value: number }>()
				.id((d) => d.address)
				.links(simulationLinks)
				.distance(collisionRadius * 2.2) // Just a bit more than minimum distance
				.strength(0.5), // Increased strength for more stable positions
		);

		// Update positions on each tick
		simulation.on('tick', () => {
			setForceNodes([...nodesRef.current]);
		});

		simulationRef.current = simulation!;

		return () => {
			simulation.stop();
		};
	}, [address, connections]);

	const handleScale = (e: React.WheelEvent | React.TouchEvent) => {
		let scaleFactor: number;
		let pointerY: number;
		let pointerX: number;

		const rect = svgRef.current?.getBoundingClientRect();
		if (!rect) return;

		if ('deltaY' in e) {
			const delta = -e.deltaY;
			scaleFactor = delta > 0 ? 1.1 : 0.9;
			pointerX = e.clientX - rect.left;
			pointerY = e.clientY - rect.top;
		} else if (e.touches.length === 2) {
			const touch1 = e.touches[0];
			const touch2 = e.touches[1];

			const currentDist = Math.hypot(touch2.clientX - touch1.clientX, touch2.clientY - touch1.clientY);

			if (!pinchStartRef.current) {
				pinchStartRef.current = { dist: currentDist, centerX: (touch1.clientX + touch2.clientX) / 2, centerY: (touch1.clientY + touch2.clientY) / 2 };
				return;
			}

			scaleFactor = currentDist / pinchStartRef.current.dist;

			pointerX = pinchStartRef.current.centerX - rect.left;
			pointerY = pinchStartRef.current.centerY - rect.top;

			pinchStartRef.current.dist = currentDist;
		} else {
			return;
		}

		setTransform((t) => {
			const newScale = Math.min(Math.max(t.k * scaleFactor, 0.1), 4);
			const scaleRatio = newScale / t.k;
			return {
				k: newScale,
				x: pointerX - (pointerX - t.x) * scaleRatio,
				y: pointerY - (pointerY - t.y) * scaleRatio,
			};
		});
	};

	const handleTouchEnd = () => {
		pinchStartRef.current = null;
	};

	return (
		<div className={styles.map}>
			<svg
				ref={svgRef}
				preserveAspectRatio="xMidYMid meet"
				onWheel={handleScale}
				onTouchStart={handleScale}
				onTouchMove={handleScale}
				onTouchEnd={handleTouchEnd}
				onTouchCancel={handleTouchEnd}
				className={styles.mainSvg}
				{...bindPan()}
			>
				{forceNodes && (
					<g transform={`translate(${transform.x},${transform.y}) scale(${transform.k})`}>
						{graphEdges?.map((edge, i) => {
							const otherNode = forceNodes.find((n) => n.address === edge.address);
							if (!otherNode) return null;
							const centerNode = forceNodes.find((n) => n.address === address);
							if (!centerNode?.x || !centerNode?.y) return null;
							return (
								<Edge
									key={`edge-${i}`}
									direction={edge.direction}
									value={edge.value}
									centerX={centerNode.x}
									centerY={centerNode.y}
									otherX={otherNode.x ?? 0}
									otherY={otherNode.y ?? 0}
								/>
							);
						})}

						{forceNodes.map((node, index) => {
							const isCenter = node.address === address;

							return (
								<g key={`node-${node.id}`} transform={`translate(${node.x ?? 0},${node.y ?? 0})`} {...nodeDragBind(index)}>
									<Node data={node} jettonImages={node.jettonImages} isCenter={isCenter} />
								</g>
							);
						})}
					</g>
				)}
			</svg>
		</div>
	);
};

export default BubblemapCanvas;
