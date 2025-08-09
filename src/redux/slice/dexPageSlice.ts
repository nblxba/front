import { createSlice } from "@reduxjs/toolkit";

export interface DexPageSliceInterface {
	pickedAddress: {
		address: string;
		name: string;
		balance: string;
		createdAt: number
	}
}

const initialState: DexPageSliceInterface = {
	pickedAddress: {
		address: "UQAupoEGJMu5WjnhHWGMAaHvPXs72BY0I_erHKY_DaXVYErq",
		name: "daytona-project.com",
		balance: '0',
		createdAt: Date.now()
	}
}

const dexPageSlice = createSlice({
	name: 'dex page',
	initialState,
	reducers: {
		
	}	
})

export const {} = dexPageSlice.actions;
export default dexPageSlice.reducer;