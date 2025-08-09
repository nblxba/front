export const horizontalResize = (
	e: MouseEvent | TouchEvent,
	ref: React.RefObject<HTMLDivElement | null>,
	isDraggingRef: React.RefObject<boolean>,
	localStorageKey: string,
) => {
	if (!ref.current || !isDraggingRef.current) return;

	const rect = ref.current.getBoundingClientRect();
	const parentWidth = rect.width;
	let x: number;

	if (e instanceof MouseEvent) {
		x = e.clientX - rect.left;
	} else if (e instanceof TouchEvent) {
		x = (e.touches[0] || e.changedTouches[0]).clientX - rect.left;
	} else {
		return [50, 50];
	}

	const left = (x / parentWidth) * 100;
	const right = 100 - left;

	let resultWidths = [50, 50];

	if (left < 5) {
		resultWidths = [0, 100];
	} else if (left > 95) {
		resultWidths = [100, 0];
	} else {
		resultWidths = [Math.max(0, Math.min(100, left)), Math.max(0, Math.min(100, right))];
	}

	localStorage.setItem(localStorageKey, JSON.stringify(resultWidths));
	return resultWidths;
};

export const verticalResize = (
	e: MouseEvent | TouchEvent,
	ref: React.RefObject<HTMLDivElement | null>,
	isDraggingRef: React.RefObject<boolean>,
	localStorageKey: string,
) => {
	if (!ref.current || !isDraggingRef.current) return;

	const rect = ref.current.getBoundingClientRect();
	const parentHeight = rect.height;
	let y: number;

	if (e instanceof MouseEvent) {
		y = e.clientY - rect.top;
	} else if (e instanceof TouchEvent) {
		y = (e.touches[0] || e.changedTouches[0]).clientY - rect.top;
	} else {
		return [50, 50];
	}

	const top = (y / parentHeight) * 100;
	const bottom = 100 - top;

	let resultHeights = [50, 50];

	if (top < 5) {
		resultHeights = [0, 100, 0, parentHeight];
	} else if (top > 95) {
		resultHeights = [100, 0, parentHeight, 0];
	} else {
		resultHeights = [
			Math.max(0, Math.min(100, top)),
			Math.max(0, Math.min(100, bottom))
		];
	}

	localStorage.setItem(localStorageKey, JSON.stringify(resultHeights));
	return resultHeights;
};
