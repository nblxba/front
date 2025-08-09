import React, { useState } from 'react';
import styles from './Header.module.scss';
import { ChevronIcon } from '../Icons';
import { AnimatePresence, motion } from 'motion/react';

interface ILang {
	code: 'en' | 'ru' | 'fr' | 'es';
}

const langs: ILang[] = [{ code: 'en' }, { code: 'ru' }];

const Lang: React.FC = () => {
	const [currentLang, setCurrentLang] = useState<ILang>(langs[0]);
	const [listOpened, setListOpened] = useState<boolean>(false);

	const handleToggleLang = () => {
		setListOpened((prev) => !prev);
	};

	const handlePickLang = (lang: ILang) => {
		handleToggleLang();
		setCurrentLang(lang);
	};

	return (
		<div className={listOpened ? styles.langWrapperOpened : styles.langWrapper} style={{ height: listOpened ? 48 + 48 * langs.length : 48 }}>
			<div className={styles.lang} onClick={handleToggleLang}>
				<p className={styles.langName}>{currentLang.code.toUpperCase()}</p>
				<div className={styles.chevron} style={{ transform: listOpened ? 'translateY(-50%) rotate(180deg)' : 'translateY(-50%)' }}>
					<ChevronIcon />
				</div>
			</div>

			<AnimatePresence>
				{listOpened && (
					<div className={styles.langsList}>
						{langs.map((l, index) => {
							return (
								<motion.div
									onClick={() => handlePickLang(l)}
									key={index}
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									className={styles.lang}
								>
									<p className={styles.langName}>{l.code.toUpperCase()}</p>
								</motion.div>
							);
						})}
					</div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Lang;
