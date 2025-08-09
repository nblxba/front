// src/app/hooks.ts
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import indexatorReducer, { type IndexatorSliceInterface } from './slice/indexatorSlice';
import dexReducer, { type DexPageSliceInterface } from './slice/dexPageSlice';

const reduxStore = configureStore({
	reducer: {
		indexator: indexatorReducer,
		dex: dexReducer
	},
});

export default reduxStore;

type RootState = {
	indexator: IndexatorSliceInterface;
	dex: DexPageSliceInterface;
};

export const useAppDispatch = () => useDispatch<typeof reduxStore.dispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
