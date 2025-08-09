import React, { useRef, useEffect } from 'react';
import { AreaSeries, createChart } from 'lightweight-charts';
import type { IBalanceHistory } from './BalanceHistory';
import styles from './BalanceHistory.module.scss';

interface Props {
	data: IBalanceHistory;
}

const initialData = [
    { time: '2018-12-22', value: 32.51 },
    { time: '2018-12-23', value: 31.11 },
    { time: '2018-12-24', value: 27.02 },
    { time: '2018-12-25', value: 27.32 },
    { time: '2018-12-26', value: 25.17 },
    { time: '2018-12-27', value: 28.89 },
    { time: '2018-12-28', value: 25.46 },
    { time: '2018-12-29', value: 23.92 },
    { time: '2018-12-30', value: 22.68 },
    { time: '2018-12-31', value: 22.67 },
    { time: '2019-01-01', value: 22.50 },
    { time: '2019-01-02', value: 23.10 },
    { time: '2019-01-03', value: 23.45 },
    { time: '2019-01-04', value: 24.20 },
    { time: '2019-01-05', value: 24.00 },
    { time: '2019-01-06', value: 23.80 },
    { time: '2019-01-07', value: 24.60 },
    { time: '2019-01-08', value: 25.00 },
    { time: '2019-01-09', value: 25.40 },
    { time: '2019-01-10', value: 25.90 },
    { time: '2019-01-11', value: 26.10 },
    { time: '2019-01-12', value: 26.50 },
    { time: '2019-01-13', value: 26.70 },
    { time: '2019-01-14', value: 27.00 },
    { time: '2019-01-15', value: 27.50 },
    { time: '2019-01-16', value: 27.80 },
    { time: '2019-01-17', value: 28.00 },
    { time: '2019-01-18', value: 28.10 },
    { time: '2019-01-19', value: 28.30 },
    { time: '2019-01-20', value: 28.50 },
    { time: '2019-01-21', value: 28.80 },
    { time: '2019-01-22', value: 29.10 },
    { time: '2019-01-23', value: 29.30 },
    { time: '2019-01-24', value: 29.60 },
    { time: '2019-01-25', value: 30.00 },
    { time: '2019-01-26', value: 30.30 },
    { time: '2019-01-27', value: 30.50 },
    { time: '2019-01-28', value: 30.80 },
    { time: '2019-01-29', value: 31.10 },
    { time: '2019-01-30', value: 31.20 },
    { time: '2019-01-31', value: 31.40 },
    { time: '2019-02-01', value: 31.50 },
    { time: '2019-02-02', value: 31.80 },
    { time: '2019-02-03', value: 32.00 },
    { time: '2019-02-04', value: 32.20 },
    { time: '2019-02-05', value: 32.30 },
    { time: '2019-02-06', value: 32.50 },
    { time: '2019-02-07', value: 32.70 },
    { time: '2019-02-08', value: 32.90 },
    { time: '2019-02-09', value: 33.10 },
    { time: '2019-02-10', value: 33.20 },
    { time: '2019-02-11', value: 33.40 },
    { time: '2019-02-12', value: 33.50 },
    { time: '2019-02-13', value: 33.60 },
    { time: '2019-02-14', value: 33.80 },
    { time: '2019-02-15', value: 34.00 },
    { time: '2019-02-16', value: 34.10 },
    { time: '2019-02-17', value: 34.30 },
    { time: '2019-02-18', value: 34.50 },
    { time: '2019-02-19', value: 34.60 },
    { time: '2019-02-20', value: 34.80 },
    { time: '2019-02-21', value: 35.00 },
    { time: '2019-02-22', value: 35.10 },
    { time: '2019-02-23', value: 35.20 },
    { time: '2019-02-24', value: 35.40 },
    { time: '2019-02-25', value: 35.60 },
    { time: '2019-02-26', value: 35.80 },
    { time: '2019-02-27', value: 36.00 },
    { time: '2019-02-28', value: 36.10 },
    { time: '2019-03-01', value: 36.30 },
    { time: '2019-03-02', value: 36.50 },
    { time: '2019-03-03', value: 36.70 },
    { time: '2019-03-04', value: 36.90 },
    { time: '2019-03-05', value: 37.10 },
    { time: '2019-03-06', value: 37.30 },
    { time: '2019-03-07', value: 37.50 },
    { time: '2019-03-08', value: 37.70 },
    { time: '2019-03-09', value: 37.90 },
    { time: '2019-03-10', value: 38.00 },
    { time: '2019-03-11', value: 38.20 },
    { time: '2019-03-12', value: 38.40 },
    { time: '2019-03-13', value: 38.50 },
    { time: '2019-03-14', value: 38.70 },
    { time: '2019-03-15', value: 38.90 },
    { time: '2019-03-16', value: 39.10 },
    { time: '2019-03-17', value: 39.30 },
    { time: '2019-03-18', value: 39.50 },
    { time: '2019-03-19', value: 39.60 },
    { time: '2019-03-20', value: 39.80 },
    { time: '2019-03-21', value: 40.00 },
    { time: '2019-03-22', value: 40.20 },
    { time: '2019-03-23', value: 40.40 },
    { time: '2019-03-24', value: 40.60 },
    { time: '2019-03-25', value: 40.80 },
    { time: '2019-03-26', value: 41.00 },
    { time: '2019-03-27', value: 41.20 },
    { time: '2019-03-28', value: 41.40 },
    { time: '2019-03-29', value: 41.60 },
    { time: '2019-03-30', value: 41.80 },
    { time: '2019-03-31', value: 42.00 },
    { time: '2019-04-01', value: 42.20 },
    { time: '2019-04-02', value: 42.40 },
    { time: '2019-04-03', value: 42.60 },
    { time: '2019-04-04', value: 42.80 },
    { time: '2019-04-05', value: 43.00 },
    { time: '2019-04-06', value: 43.20 },
];

const BalanceHistoryChart: React.FC<Props> = ({}) => {
	const chartRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!chartRef.current) return;
		const chart = createChart('chartRef', {
			layout: {
				background: { color: 'transparent' },
			},
			grid: {
				vertLines: {visible: false},
				horzLines: {visible: false}
			}
		});

		chart.timeScale().fitContent();
		const handleResize = () => {
			if (!chartRef.current) return;
			chart.applyOptions({ width: chartRef.current.clientWidth });
		};
		const newSeries = chart.addSeries(AreaSeries, { lineColor: 'red', topColor: 'blue', bottomColor: 'var(--text-dim)', lineWidth: 2 });


		newSeries.setData(initialData);

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
			chart.remove();
		};
	}, []);

	return <div id="chartRef" ref={chartRef} className={styles.chart} title="График баланса" />;
};

export default BalanceHistoryChart;