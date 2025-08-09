import React, { useEffect, useState } from 'react';
import styles from './AccountInfo.module.scss';
import { CopyIcon } from '../Icons';
import SimpleTabs from '../SimpleTabs/SimpleTabs';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

interface AccountInterface {
	username: string;
	subtitle: string;
	image: string;
	socials: SocialInterface[];
}

interface SocialInterface {
	title: string;
	description: string;
	id: string | number;
	link: {
		short: string;
		url: string;
	};
}

const account: AccountInterface = {
	username: 'username',
	subtitle: 'Taiga.Labs.Pro',
	image: 'https://i.guim.co.uk/img/static/sys-images/Film/Pix/pictures/2009/12/21/1261390518223/Avatar-2009-001.jpg?width=465&dpr=1&s=none&crop=none',
	socials: [
		{
			title: 'Telegram',
			description: 'telegram description',
			id: '123123123',
			link: {
				short: '@taiga_labs_pro',
				url: 'https://t.me/taiga_labs_pro',
			},
		},
		{
			title: 'X.com',
			description: 'Description for X.com',
			id: 'asasefefe',
			link: {
				short: 'Taiga on X',
				url: 'https://x.com/taiga_labs_pro',
			},
		},
	],
};

interface Props {
	address: string;
}

const AccountInfo: React.FC<Props> = ({ address }) => {
	const {  } = useQuery({
		queryKey: ['indexatorAccountInfo'],
		queryFn: async () => {
			const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/accounts/social?address=${address}`);
			return data
		},
		enabled: !!address,
	});
	const [pickedTab, setPickedTab] = useState<string>(account.socials[0].title);
	const [currentSocial, setCurrentSocial] = useState<SocialInterface>(account.socials[0]);

	useEffect(() => {
		const picked = account.socials.find((a) => a.title === pickedTab);
		if (!picked) return;

		setCurrentSocial(picked);
	}, [pickedTab]);

	return (
		<div className={styles.wrapper}>
			<SimpleTabs list={account.socials.map((a) => a.title)} picked={pickedTab} setPicked={setPickedTab} />

			<div className={styles.accountWrapper}>
				<div className={styles.avatar}>
					<img src={account.image} alt="" />
				</div>

				<div className={styles.accountContent}>
					<p className={styles.username}>{account.username}</p>
					<div>
						<p className={styles.text} style={{ textDecoration: 'underline' }}>
							{account.subtitle}
						</p>
						{/* <p className={styles.text}>{'Channel: 123 subs'}</p> */}
					</div>
				</div>
			</div>

			<div className={styles.descriptionWrapper}>
				<p className={styles.text}>
					Description: <span>{currentSocial?.description}</span>
				</p>
				<div className={styles.copy}>
					<p className={styles.text}>
						ID: <span>{currentSocial?.id}</span>
					</p>
					<button className={styles.copyIcon}>
						<CopyIcon />
					</button>
				</div>
				{currentSocial ? <a href={currentSocial.link.url}>{currentSocial.link.short}</a> : <div className={styles.link_skeleton} />}
			</div>
		</div>
	);
};

export default AccountInfo;
