import React from 'react';
import styles from './BalanceHistory.module.scss';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import type { IBalanceHistory } from './BalanceHistory';

interface Props {
	data: IBalanceHistory;
}

const Chart: React.FC<Props> = ({ data }) => {
	return (
		<div className={styles.chart}>
			<ResponsiveContainer width="100%" height="100%">
				<AreaChart data={data.history.slice(-50)}>
					<defs>
						<linearGradient id="area-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
							<stop offset="0%" stopColor="var(--main-color-blue)" stopOpacity={0.6} />
							<stop offset="100%" stopColor="var(--main-color-blue)" stopOpacity={0.1} />
						</linearGradient>
					</defs>
					<YAxis
						axisLine={{ stroke: 'var(--text-lighter)', strokeWidth: 2 }}
						dataKey={'amount'}
						tick={{ fill: 'var(--text-main)', fontSize: 14, fontWeight: 500 }}
						tickFormatter={(t) => `$${new Intl.NumberFormat('ru-RU').format(t.toFixed(2))}`}
						tickLine={false}
						tickCount={10}
					/>
					<CartesianGrid
						verticalCoordinatesGenerator={(props) => (props.width > 450 ? [150, 300, 450] : [200, 400])}
						stroke="var(--main-hover)"
						vertical={false}
					/>
					<XAxis tickCount={0} axisLine={{ stroke: 'var(--text-lighter)', strokeWidth: 2 }} tickLine={false} dataKey={'timestamp'} />
					<Area
						dot={false}
						activeDot={{ display: 'none', fill: 'red' }}
						type="monotone"
						dataKey="amount"
						stroke="var(--main-color-blue)"
						fill="url(#area-gradient)"
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	);
};

export default Chart;
