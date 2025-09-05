import { configureStore } from '@reduxjs/toolkit';
import charactersReducer from './slices/charactersSlice';
import vehiclesReducer from './slices/vehiclesSlice';
import favoritesReducer from './slices/favoritesSlice';
import uiReducer from './slices/uiSlice';
import mapReducer from './slices/mapSlice';

export const store = configureStore({
  reducer: {
    characters: charactersReducer,
    vehicles: vehiclesReducer,
    favorites: favoritesReducer,
    ui: uiReducer,
    map: mapReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializable check
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

// Type definitions for TypeScript projects
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
