import { useDispatch, useSelector } from 'react-redux';
import { store } from './index';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = useDispatch;
export const useAppSelector = useSelector;

// Custom hook for characters
export const useCharacters = () => {
  const characters = useAppSelector(state => state.characters.characters);
  const loading = useAppSelector(state => state.characters.loading);
  const error = useAppSelector(state => state.characters.error);
  const searchTerm = useAppSelector(state => state.characters.searchTerm);
  const pagination = useAppSelector(state => ({
    currentPage: state.characters.currentPage,
    totalPages: state.characters.totalPages,
    hasNextPage: state.characters.hasNextPage,
    hasPreviousPage: state.characters.hasPreviousPage,
    totalCount: state.characters.totalCount,
  }));

  return {
    characters,
    loading,
    error,
    searchTerm,
    pagination,
  };
};

// Custom hook for vehicles
export const useVehicles = () => {
  const loading = useAppSelector(state => state.vehicles.loading);
  const error = useAppSelector(state => state.vehicles.error);
  const vehiclesById = useAppSelector(state => state.vehicles.vehiclesById);

  return {
    loading,
    error,
    vehiclesById,
  };
};

// Custom hook for favorites
export const useFavorites = () => {
  const favoriteCharacters = useAppSelector(state => state.favorites.favoriteCharacters);
  const maxFavorites = useAppSelector(state => state.favorites.maxFavorites);
  const favoritesCount = useAppSelector(state => state.favorites.favoriteCharacters.length);
  const canAddToFavorites = useAppSelector(state =>
    state.favorites.favoriteCharacters.length < state.favorites.maxFavorites
  );

  return {
    favoriteCharacters,
    maxFavorites,
    favoritesCount,
    canAddToFavorites,
  };
};

// Custom hook for UI
export const useUI = () => {
  const vehiclesModal = useAppSelector(state => state.ui.vehiclesModal);
  const globalLoading = useAppSelector(state => state.ui.globalLoading);
  const globalError = useAppSelector(state => state.ui.globalError);
  const theme = useAppSelector(state => state.ui.theme);
  const sidebarCollapsed = useAppSelector(state => state.ui.sidebarCollapsed);
  const breakpoint = useAppSelector(state => state.ui.breakpoint);
  const searchFocused = useAppSelector(state => state.ui.searchFocused);
  const paginationVisible = useAppSelector(state => state.ui.paginationVisible);

  return {
    vehiclesModal,
    globalLoading,
    globalError,
    theme,
    sidebarCollapsed,
    breakpoint,
    searchFocused,
    paginationVisible,
  };
};

// Custom hook for combined character and favorite data
export const useCharactersWithFavorites = () => {
  const characters = useAppSelector(state => state.characters.characters);
  const favorites = useAppSelector(state => state.favorites.favoriteCharacters);

  const charactersWithFavorites = characters.map(character => ({
    ...character,
    isFavorite: favorites.some(fav => fav.url === character.url),
  }));

  return charactersWithFavorites;
};

// Custom hook for checking if a character is favorite
export const useIsFavorite = (characterUrl) => {
  return useAppSelector(state =>
    state.favorites.favoriteCharacters.some(fav => fav.url === characterUrl)
  );
};

// ... existing code ...

// Custom hook for getting vehicles for a character
export const useVehiclesForCharacter = (vehicleUrls) => {
  const vehiclesById = useAppSelector(state => state.vehicles.vehiclesById);

  if (!vehicleUrls || vehicleUrls.length === 0) return [];

  return vehicleUrls
    .map(url => {
      const match = url.match(/\/(\d+)\/$/);
      return match ? vehiclesById[match[1]] : null;
    })
    .filter(Boolean);
};

// Custom hook for map
export const useMap = () => {
  const center = useAppSelector(state => state.map.center);
  const zoom = useAppSelector(state => state.map.zoom);
  const vehicleLocations = useAppSelector(state => state.map.vehicleLocations);
  const selectedVehicle = useAppSelector(state => state.map.selectedVehicle);
  const isMapVisible = useAppSelector(state => state.map.isMapVisible);
  const loading = useAppSelector(state => state.map.loading);
  const error = useAppSelector(state => state.map.error);

  return {
    center,
    zoom,
    vehicleLocations,
    selectedVehicle,
    isMapVisible,
    loading,
    error,
  };
};

// Custom hook for vehicle locations
export const useVehicleLocations = () => {
  return useAppSelector(state => state.map.vehicleLocations);
};

// Custom hook for selected vehicle
export const useSelectedVehicle = () => {
  return useAppSelector(state => state.map.selectedVehicle);
};

