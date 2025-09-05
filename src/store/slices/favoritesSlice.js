import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favoriteCharacters: [],
  favoritesCount: 0,
  maxFavorites: 10, // Limit to prevent UI clutter
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      const character = action.payload;
      const exists = state.favoriteCharacters.find(
        fav => fav.url === character.url
      );

      if (!exists && state.favoriteCharacters.length < state.maxFavorites) {
        state.favoriteCharacters.push({
          ...character,
          addedAt: Date.now(),
        });
      }
    },

    removeFromFavorites: (state, action) => {
      const characterUrl = action.payload;
      state.favoriteCharacters = state.favoriteCharacters.filter(
        fav => fav.url !== characterUrl
      );
    },

    clearFavorites: (state) => {
      state.favoriteCharacters = [];
    },

    reorderFavorites: (state, action) => {
      const { sourceIndex, destinationIndex } = action.payload;
      const [removed] = state.favoriteCharacters.splice(sourceIndex, 1);
      state.favoriteCharacters.splice(destinationIndex, 0, removed);
    },

    setMaxFavorites: (state, action) => {
      state.maxFavorites = Math.max(1, action.payload);
      // Remove excess favorites if new limit is lower
      if (state.favoriteCharacters.length > state.maxFavorites) {
        state.favoriteCharacters = state.favoriteCharacters.slice(0, state.maxFavorites);
      }
    },

    resetFavoritesState: () => initialState,
  },
});

export const {
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
  reorderFavorites,
  setMaxFavorites,
  resetFavoritesState,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;

