import React, { useLayoutEffect, useState } from 'react';
import styles from './Indexator.module.scss';
import ResizableGrid from '../../components/ResizableGrid/ResizableGrid';
import AccountInfo from '../../components/AccountInfo/AccountInfo';
import WalletStats from '../../components/WalletStats/WalletStats';
import TransactionsBar from './TransactionsBar/TransactionsBar';
import BubbleMap from '../../components/Bubblemap/BubbleMap';
import BalanceHistory from '../../components/BalanceHistory/BalanceHistory';
import Timeline from '../../components/Timeline/Timeline';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch } from '../../redux/reduxStore';
import { setPickedAddress } from '../../redux/slice/indexatorSlice';
import { useTonWallet } from '@tonconnect/ui-react';
import HeaderWallet from '../../components/Header/HeaderWallet';
import { Address } from '@ton/ton';

const localStorageKeys = {
	fullscreenInfoKey: 'indexatorFullscreenInfo',
	columnsWidthKey: 'indexatorWidths',
	leftColumnKey: 'indexatorLeftHeights',
	rightColumnKey: 'indexatorRightHeights',
};

const Indexator: React.FC = () => {
	const [isFull, setIsFull] = useState<boolean>(false);
	const wallet = useTonWallet();

	const { address } = useParams();
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	useLayoutEffect(() => {
		// if (!address && wallet) {
		// 	const connectedWalletAddress = Address.parse(wallet.account.address).toString({ bounceable: false });
		// 	navigate(`/indexator/${connectedWalletAddress}`);
		// 	dispatch(setPickedAddress(connectedWalletAddress));
		// }

		// if (address) {
		// 	dispatch(setPickedAddress(address));
		// }

		dispatch(setPickedAddress(address));
	}, [address, wallet]);

	if (!address && !wallet) {
		return (
			<div className={styles.wrapper}>
				<div className={styles.connectWallet}>
					<h1>ACCOUNT DISCONNECTED</h1>
					<p>Connect wallet to explore</p>
					<div className={styles.connectBtn}>
						<HeaderWallet />
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className={styles.wrapper}>
			<div className={styles.indexator}>
				<ResizableGrid
					localStorageKeys={localStorageKeys}
					topLeftChildren={<AccountInfo address={address ? address : wallet?.account.address || 'none'} />}
					topRightChildren={({ fullscreenButton }) => <BalanceHistory fullscreenButton={fullscreenButton} />}
					bottomLeftChildren={({ fullscreenButton }) => <WalletStats fullscreenButton={fullscreenButton} />}
					bottomRightChildren={({ fullscreenButton }) => <BubbleMap page="indexator" fullscreenButton={fullscreenButton} />}
				/>

				<Timeline page="indexator" />
			</div>
			<TransactionsBar isFull={isFull} setIsFull={setIsFull} />
		</div>
	);
};

export default Indexator;
