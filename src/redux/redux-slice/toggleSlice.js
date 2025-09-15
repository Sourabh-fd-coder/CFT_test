import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isGridView: true,
};

const toggleSlice = createSlice({
    name: 'toggle',
    initialState,
    reducers: {
        setIsGridView: (state, action) => {
            state.isGridView = action.payload;
        },
    },
});

export const { setIsGridView } = toggleSlice.actions;
export default toggleSlice.reducer;
