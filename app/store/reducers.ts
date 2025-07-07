// src/app/reducers.js
import { combineReducers } from 'redux';
import { counterSlice } from './features/counter';
// Import your individual reducers here
// import userReducer from '../features/user/userSlice';

const rootReducer = combineReducers({
    // user: userReducer,
    // Add other reducers here
    counter: counterSlice.reducer,
});

export default rootReducer;