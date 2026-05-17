import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';

import authReducer from './authSlice';
import teamReducer from './teamSlice';
import leagueReducer from './leagueSlice';

const rootReducer = combineReducers({
    auth: authReducer,
    team: teamReducer,
    league: leagueReducer,
});

const customStorage = {
    getItem: (key: string) => {
        return Promise.resolve(localStorage.getItem(key));
    },
    setItem: (key: string, item: string) => {
        return Promise.resolve(localStorage.setItem(key, item));
    },
    removeItem: (key: string) => {
        return Promise.resolve(localStorage.removeItem(key));
    },
};

const persistConfig = {
    key: 'root',
    storage: customStorage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
