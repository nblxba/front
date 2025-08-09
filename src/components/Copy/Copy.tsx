import React, { useEffect, useState } from 'react';
import { CopyIcon, DoneIcon } from '../Icons';
import copy from 'copy-to-clipboard';

interface Props {
	toCopy: string;
}

const Copy: React.FC<Props> = ({ toCopy }) => {
	const [isCopied, setIsCopied] = useState<boolean>(false);
	useEffect(() => {
		if (!isCopied) return;

		const timeout = setTimeout(() => setIsCopied(false), 2000);

		return () => clearTimeout(timeout);
	}, [isCopied]);

	const handleCopyAddress = (e: any) => {
		e.stopPropagation();
		setIsCopied(true);
		copy(toCopy);
	};

	return (
		<button className="copy" onClick={handleCopyAddress}>
			{isCopied ? <DoneIcon /> : <CopyIcon />}
		</button>
	);
};

export default Copy;
