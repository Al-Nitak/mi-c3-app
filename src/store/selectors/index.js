import { createSelector } from '@reduxjs/toolkit';

// Base selectors
export const selectCharacters = (state) => state.characters;
export const selectVehicles = (state) => state.vehicles;
export const selectFavorites = (state) => state.favorites;
export const selectUI = (state) => state.ui;

// Character selectors
export const selectCharactersList = createSelector(
  [selectCharacters],
  (characters) => characters.characters
);

export const selectCharactersLoading = createSelector(
  [selectCharacters],
  (characters) => characters.loading
);

export const selectCharactersError = createSelector(
  [selectCharacters],
  (characters) => characters.error
);

export const selectSearchTerm = createSelector(
  [selectCharacters],
  (characters) => characters.searchTerm
);

export const selectPagination = createSelector(
  [selectCharacters],
  (characters) => ({
    currentPage: characters.currentPage,
    totalPages: characters.totalPages,
    hasNextPage: characters.hasNextPage,
    hasPreviousPage: characters.hasPreviousPage,
    totalCount: characters.totalCount,
  })
);

// Vehicle selectors
export const selectVehiclesLoading = createSelector(
  [selectVehicles],
  (vehicles) => vehicles.loading
);

export const selectVehiclesError = createSelector(
  [selectVehicles],
  (vehicles) => vehicles.error
);

export const selectVehiclesById = createSelector(
  [selectVehicles],
  (vehicles) => vehicles.vehiclesById
);

export const selectVehicleById = createSelector(
  [selectVehiclesById],
  (vehiclesById) => (id) => vehiclesById[id]
);

// Favorites selectors
export const selectFavoriteCharacters = createSelector(
  [selectFavorites],
  (favorites) => favorites.favoriteCharacters
);

export const selectMaxFavorites = createSelector(
  [selectFavorites],
  (favorites) => favorites.maxFavorites
);

export const selectFavoritesCount = createSelector(
  [selectFavoriteCharacters],
  (favorites) => favorites.length
);

export const selectIsFavorite = createSelector(
  [selectFavoriteCharacters],
  (favorites) => (characterUrl) => favorites.some(fav => fav.url === characterUrl)
);

export const selectCanAddToFavorites = createSelector(
  [selectFavoritesCount, selectMaxFavorites],
  (count, max) => count < max
);

// UI selectors
export const selectVehiclesModal = createSelector(
  [selectUI],
  (ui) => ui.vehiclesModal
);

export const selectIsVehiclesModalOpen = createSelector(
  [selectVehiclesModal],
  (modal) => modal.isOpen
);

export const selectGlobalLoading = createSelector(
  [selectUI],
  (ui) => ui.globalLoading
);

export const selectGlobalError = createSelector(
  [selectUI],
  (ui) => ui.globalError
);

export const selectTheme = createSelector(
  [selectUI],
  (ui) => ui.theme
);

export const selectSidebarCollapsed = createSelector(
  [selectUI],
  (ui) => ui.sidebarCollapsed
);

export const selectBreakpoint = createSelector(
  [selectUI],
  (ui) => ui.breakpoint
);

export const selectSearchFocused = createSelector(
  [selectUI],
  (ui) => ui.searchFocused
);

export const selectPaginationVisible = createSelector(
  [selectUI],
  (ui) => ui.paginationVisible
);

// Combined selectors
export const selectCharactersWithFavorites = createSelector(
  [selectCharactersList, selectFavoriteCharacters],
  (characters, favorites) =>
    characters.map(character => ({
      ...character,
      isFavorite: favorites.some(fav => fav.url === character.url),
    }))
);

export const selectCharacterById = createSelector(
  [selectCharactersList],
  (characters) => (id) => characters.find(char => char.url.includes(`/${id}/`))
);

export const selectVehiclesForCharacter = createSelector(
  [selectVehiclesById],
  (vehiclesById) => (vehicleUrls) => {
    if (!vehicleUrls || vehicleUrls.length === 0) return [];

    return vehicleUrls
      .map(url => {
        const match = url.match(/\/(\d+)\/$/);
        return match ? vehiclesById[match[1]] : null;
      })
      .filter(Boolean);
  }
);

