import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import styles from './WalletStats.module.scss';

interface Props {
	assetsList: {
		asset: string;
		image: string;
		percentage: number;
	}[];
}

const AssetsDonut: React.FC<Props> = ({ assetsList }) => {
	const ref = useRef(null);

	const imageDiameter = 20;
	const donutWidth = 25;
	const borderWidth = 0.5;

	useEffect(() => {
		const width = 160;
		const height = 160;

		const radius = Math.min(width, height) / 2;
		const innerRadius = radius - donutWidth;

		// Очистка svg перед отрисовкой
		const svgElement = d3.select(ref.current);
		svgElement.selectAll('*').remove();

		const svg = d3
			.select(ref.current)
			.attr('width', '100%')
			.attr('height', '100%')
			.attr('viewBox', `0 0 ${225} ${225}`)
			.append('g')
			.attr('transform', `translate(${225 / 2}, ${225 / 2})`);

		const pie = d3
			.pie<any>()
			.value((d) => d.percentage)
			.sort(null)
			.endAngle(2 * Math.PI * -1);

		const arc = d3.arc<any>().innerRadius(innerRadius).outerRadius(radius);

		const arcs = svg.selectAll('arc').data(pie(assetsList)).enter().append('g');

		const colorScale = d3.scaleOrdinal(d3.schemeCategory10); // или свой массив цветов

		arcs.append('path')
			.attr('d', arc)
			.attr('fill', (_, i) => colorScale(i.toString()));

		arcs.each(function (d, i, nodes) {
			if (i === 0) return;

			const group = d3.select(nodes[i]);
			const r = (innerRadius + radius) / 2;

			const xStart = Math.cos(d.startAngle - Math.PI / 2) * r;
			const yStart = Math.sin(d.startAngle - Math.PI / 2) * r;

			// Свой круг
			group
				.append('circle')
				.attr('r', donutWidth / 2)
				.attr('fill', colorScale(i.toString()))
				.attr('transform', `translate(${xStart},${yStart})`);

			// Изображение в центре круга
			group
				.append('circle')
				.attr('r', imageDiameter / 2 + borderWidth) // чуть больше, чем радиус картинки (10 + 3)
				.attr('fill', 'white')
				.attr('strokeWidth', 2)
				.attr('transform', `translate(${xStart},${yStart})`);

			// group
			// 	.append('text')
			// 	.text(`${d.data.percentage}%`)
			// 	.attr('x', xTextEnd) // немного правее круга
			// 	.attr('y', yTextEnd) // чуть ниже центра
			// 	.attr('font-size', 14)
			// 	.attr('fill', 'var(--text-dim)');

			group
				.append('image')
				.attr('href', d.data.image)
				.attr('width', imageDiameter)
				.attr('height', imageDiameter)
				.attr('transform', `translate(${xStart - imageDiameter / 2},${yStart - imageDiameter / 2})`);

			// Для последнего сектора дополнительный круг с цветом первого сектора
			if (i === nodes.length - 1) {
				const firstColor = colorScale('0');

				const xEnd = Math.cos(d.endAngle - Math.PI / 2) * r;
				const yEnd = Math.sin(d.endAngle - Math.PI / 2) * r;

				group.append('circle').attr('r', 12).attr('fill', firstColor).attr('transform', `translate(${xEnd},${yEnd})`);

				// Изображение первого сектора в центре этого круга
				group
					.append('circle')
					.attr('r', imageDiameter / 2 + borderWidth) // чуть больше, чем радиус картинки (10 + 3)
					.attr('fill', 'white')
					.attr('strokeWidth', 2)
					.attr('transform', `translate(${xEnd},${yEnd})`);

				group
					.append('image')
					.attr('href', (nodes[0] as any).__data__.data.image) // картинка первого сектора
					.attr('width', imageDiameter)
					.attr('height', imageDiameter)
					.attr('transform', `translate(${xEnd - imageDiameter / 2},${yEnd - imageDiameter / 2})`);
			}
		});
	}, [assetsList]);

	return <svg className={styles.donutSvg} ref={ref}></svg>;
};

export default AssetsDonut;
