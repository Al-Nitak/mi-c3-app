import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Modal states
  vehiclesModal: {
    isOpen: false,
    characterId: null,
    characterName: '',
  },

  // Loading states
  globalLoading: false,

  // Error states
  globalError: null,

  // UI preferences
  theme: 'dark', // 'light' or 'dark'
  sidebarCollapsed: false,

  // Responsive breakpoint
  breakpoint: 'desktop', // 'mobile', 'tablet', 'desktop'

  // Search state
  searchFocused: false,

  // Pagination state
  paginationVisible: true,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Modal actions
    openVehiclesModal: (state, action) => {
      const { characterId, characterName, vehiclesCount } = action.payload;
      state.vehiclesModal.isOpen = true;
      state.vehiclesModal.characterId = characterId;
      state.vehiclesModal.characterName = characterName;
      state.vehiclesModal.vehiclesCount = vehiclesCount;
    },

    closeVehiclesModal: (state) => {
      state.vehiclesModal.isOpen = false;
      state.vehiclesModal.characterId = null;
      state.vehiclesModal.characterName = '';
    },

    // Loading actions
    setGlobalLoading: (state, action) => {
      state.globalLoading = action.payload;
    },

    // Error actions
    setGlobalError: (state, action) => {
      state.globalError = action.payload;
    },

    clearGlobalError: (state) => {
      state.globalError = null;
    },

    // Theme actions
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },

    setTheme: (state, action) => {
      state.theme = action.payload;
    },

    // Sidebar actions
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },

    setSidebarCollapsed: (state, action) => {
      state.sidebarCollapsed = action.payload;
    },

    // Breakpoint actions
    setBreakpoint: (state, action) => {
      state.breakpoint = action.payload;
    },

    // Search actions
    setSearchFocused: (state, action) => {
      state.searchFocused = action.payload;
    },

    // Pagination actions
    setPaginationVisible: (state, action) => {
      state.paginationVisible = action.payload;
    },

    // Reset actions
    resetUIState: () => initialState,
  },
});

export const {
  openVehiclesModal,
  closeVehiclesModal,
  setGlobalLoading,
  setGlobalError,
  clearGlobalError,
  toggleTheme,
  setTheme,
  toggleSidebar,
  setSidebarCollapsed,
  setBreakpoint,
  setSearchFocused,
  setPaginationVisible,
  resetUIState,
} = uiSlice.actions;

export default uiSlice.reducer;

