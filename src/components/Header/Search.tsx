import React, { useState } from 'react';
import styles from './Header.module.scss';
import { motion } from 'motion/react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Address } from '@ton/ton';
import { useNavigate } from 'react-router-dom';

const fetchAddress = async (address: string): Promise<any> => {
	const { data } = await axios.get('https://toncenter.com/api/v3/transactions', {
		params: {
			offset: 0,
			sort: 'desc',
			limit: 100,
			account: address,
		},
	});

	return data;
};

const Search: React.FC = () => {
	const [searchValue, setSearchValue] = useState<string>('');
	const [addressToSearch, setAddressToSearch] = useState<string>('');
	const navigate = useNavigate();

	const {} = useQuery({
		queryKey: ['indexatorCurrentAddress', searchValue],
		queryFn: () => fetchAddress(searchValue),
		enabled: !!addressToSearch,
	});

	const handleChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchValue(e.target.value);
	};

	const handleSearch = (e: any) => {
		e.preventDefault();

		try {
			const address = Address.parse(searchValue).toString({ bounceable: false });
			setAddressToSearch(address);
			navigate(`/indexator/${address}`);
			setSearchValue('');
		} catch (err) {
			console.log(err);
		}
	};

	return (
		<form className={styles.search} onSubmit={handleSearch}>
			<div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
				<SearchIcon />

				<input className={styles.searchInput} type="text" placeholder="Search" value={searchValue} onChange={handleChangeSearch} />
			</div>

			<motion.div whileTap={{ scale: 0.9 }} className={styles.searchBtn} onClick={handleSearch}>
				<SearchButtonIcon />
			</motion.div>
		</form>
	);
};

export default Search;

function SearchButtonIcon() {
	return (
		<svg width="20" height="15" viewBox="0 0 20 15" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				d="M18.3329 0.626709C18.0095 0.626709 17.6994 0.755943 17.4708 0.98598C17.2422 1.21602 17.1137 1.52801 17.1137 1.85334V6.75984C17.1137 7.08516 16.9853 7.39716 16.7567 7.6272C16.528 7.85723 16.2179 7.98647 15.8946 7.98647H4.20316L5.78802 6.40412C6.01759 6.17314 6.14656 5.85987 6.14656 5.53321C6.14656 5.20656 6.01759 4.89329 5.78802 4.66231C5.55846 4.43133 5.2471 4.30157 4.92244 4.30157C4.59779 4.30157 4.28643 4.43133 4.05686 4.66231L0.399471 8.34219C0.28848 8.45884 0.201477 8.5964 0.143453 8.74697C0.0215182 9.04561 0.0215182 9.38057 0.143453 9.67921C0.201477 9.82978 0.28848 9.96734 0.399471 10.084L4.05686 13.7639C4.17019 13.8788 4.30503 13.9701 4.45359 14.0324C4.60216 14.0946 4.7615 14.1267 4.92244 14.1267C5.08338 14.1267 5.24273 14.0946 5.39129 14.0324C5.53985 13.9701 5.67469 13.8788 5.78802 13.7639C5.90229 13.6498 5.99299 13.5142 6.05488 13.3647C6.11678 13.2152 6.14864 13.0549 6.14864 12.893C6.14864 12.731 6.11678 12.5707 6.05488 12.4212C5.99299 12.2718 5.90229 12.1361 5.78802 12.0221L4.20316 10.4397H15.8946C16.8646 10.4397 17.7949 10.052 18.4808 9.36191C19.1667 8.6718 19.552 7.7358 19.552 6.75984V1.85334C19.552 1.52801 19.4236 1.21602 19.1949 0.98598C18.9663 0.755943 18.6562 0.626709 18.3329 0.626709Z"
				fill="#414A60"
			/>
		</svg>
	);
}

function SearchIcon() {
	return (
		<svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				d="M29.4 31.7642L19.95 22.3142C19.2 22.9142 18.3375 23.3892 17.3625 23.7392C16.3875 24.0892 15.35 24.2642 14.25 24.2642C11.525 24.2642 9.219 23.3202 7.332 21.4322C5.445 19.5442 4.501 17.2382 4.5 14.5142C4.499 11.7902 5.443 9.48416 7.332 7.59616C9.221 5.70816 11.527 4.76416 14.25 4.76416C16.973 4.76416 19.2795 5.70816 21.1695 7.59616C23.0595 9.48416 24.003 11.7902 24 14.5142C24 15.6142 23.825 16.6517 23.475 17.6267C23.125 18.6017 22.65 19.4642 22.05 20.2142L31.5 29.6642L29.4 31.7642ZM14.25 21.2642C16.125 21.2642 17.719 20.6082 19.032 19.2962C20.345 17.9842 21.001 16.3902 21 14.5142C20.999 12.6382 20.343 11.0447 19.032 9.73366C17.721 8.42266 16.127 7.76616 14.25 7.76416C12.373 7.76216 10.7795 8.41866 9.4695 9.73366C8.1595 11.0487 7.503 12.6422 7.5 14.5142C7.497 16.3862 8.1535 17.9802 9.4695 19.2962C10.7855 20.6122 12.379 21.2682 14.25 21.2642Z"
				fill="#414A60"
			/>
		</svg>
	);
}
