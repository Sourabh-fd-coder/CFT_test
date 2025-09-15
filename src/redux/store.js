import { configureStore } from '@reduxjs/toolkit';
import toggleReducer from '../redux/redux-slice/toggleSlice';
import dataReducer from '../redux/redux-slice/dataSlice';
const store = configureStore({
    reducer: {
        toggle: toggleReducer,
        data: dataReducer,

    },
});

export default store;
