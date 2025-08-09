import type { ReactNode } from 'react';
import { DexTrackerIcon, ForDevsIcon, ForUsersIcon, FreelanceIcon, IndexatorIcon, NftLaunchIcon } from './sidebarMenuIcons';

export interface IMenuItem {
	icon: ReactNode;
	title: string;
	link: string | null;
	buttons: IMenuItemButton[] | null;
}

interface IMenuItemButton {
	title: string;
	link: string;
}

const sidebarMenuData: IMenuItem[] = [
	{
		icon: <IndexatorIcon />,
		title: 'Indexator',
		link: '/indexator',
		buttons: null,
	},
	{
		icon: <DexTrackerIcon />,
		title: 'Dex Tracker',
		link: '/dex',
		buttons: null,
	},
	{
		icon: <NftLaunchIcon />,
		title: 'NFT Launch',
		link: '/nft-launcher',
		buttons: null,
	},
	{
		icon: <ForDevsIcon />,
		title: 'For Devs',
		link: null,
		buttons: [
			{
				title: 'BuyBot',
				link: '/forDevs/buyBot',
			},
			{
				title: 'AccessBot',
				link: '/forDevs/accessBot',
			},
			{
				title: 'Vanity Address',
				link: '/forDevs/vanityAddress',
			},
			{
				title: 'NFT Alert Bot',
				link: '/forDevs/nftAlertBot',
			},
		],
	},
	{
		icon: <ForUsersIcon />,
		title: 'For Users',
		link: null,
		buttons: [
			{
				title: 'Honeypot checker',
				link: '/forUsers/honeypotChecker',
			},
			{
				title: 'Vanility wallet',
				link: '/forUsers/vanilityWallet',
			},
			{
				title: 'Swap',
				link: '/forUsers/swap',
			},
			{
				title: 'Burn',
				link: '/forUsers/burn',
			},
			{
				title: 'Lock',
				link: '/forUsers/lock',
			},
			{
				title: 'Stake',
				link: '/forUsers/stake',
			},
		],
	},
	{
		icon: <FreelanceIcon />,
		title: 'Freelance',
		link: null,
		buttons: [
			{
				title: '3D',
				link: '/freelance/3d',
			},
			{
				title: 'Pixel',
				link: '/freelance/pixel',
			},
			{
				title: '2D Art',
				link: '/freelance/2dArt',
			},
			{
				title: 'Ai',
				link: '/freelance/ai',
			},
			{
				title: 'Coding',
				link: '/freelance/coding',
			},
			{
				title: 'UI/UX',
				link: '/freelance/ui-ux',
			},
		],
	},
];

export default sidebarMenuData;
