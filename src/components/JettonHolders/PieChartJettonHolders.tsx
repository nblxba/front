import React from 'react';
import { Cell, Pie, PieChart } from 'recharts';

const data = [
	{
		x: 'asdf0',
		y: 400,
	},
	{
		x: 'asdf1',
		y: 200,
	},
	{
		x: 'asdf2',
		y: 10,
	},

	{
		x: 'asdf3',
		y: 50,
	},
];
const radius = 100;

const colors = ['rgba(88, 86, 214, 1)', 'rgba(175, 82, 222, 1)', 'rgba(65, 74, 96, 1)', 'rgba(93, 100, 117, 1)', 'var(--main-hover)'];

const PieChartJettonHolders: React.FC = () => {
	return (
		<PieChart width={200} height={200}>
			<Pie
				data={data}
				innerRadius={radius - 25}
				outerRadius={radius}
				strokeLinecap="round"
				fill="white"
				paddingAngle={3}
				stroke={'rgba(9, 12, 20, 1)'}
				strokeWidth={2}
				dataKey={'y'}
			>
				{data.map((_, i) => (
					<Cell key={`cell-${i}`} fill={colors[i]} />
				))}
			</Pie>
		</PieChart>
	);
};

export default PieChartJettonHolders;
