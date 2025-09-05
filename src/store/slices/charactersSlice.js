import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import starWarsAPI from '../../services/api';

// Async thunks
export const fetchCharacters = createAsyncThunk(
  'characters/fetchCharacters',
  async ({ search = '', page = 1 }, { rejectWithValue }) => {
    try {
      const response = await starWarsAPI.getCharacters(search, page);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const searchCharacters = createAsyncThunk(
  'characters/searchCharacters',
  async (searchTerm, { rejectWithValue }) => {
    try {
      const response = await starWarsAPI.getCharacters(searchTerm, 1);
      return { ...response, searchTerm };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  characters: [],
  loading: false,
  error: null,
  searchTerm: '',
  currentPage: 1,
  totalPages: 1,
  hasNextPage: false,
  hasPreviousPage: false,
  totalCount: 0,
};

const charactersSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {
    clearCharacters: (state) => {
      state.characters = [];
      state.currentPage = 1;
      state.totalPages = 1;
      state.hasNextPage = false;
      state.hasPreviousPage = false;
      state.totalCount = 0;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetCharactersState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // fetchCharacters
      .addCase(fetchCharacters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCharacters.fulfilled, (state, action) => {
        state.loading = false;
        state.characters = action.payload.results;
        state.currentPage = action.payload.next
          ? new URL(action.payload.next).searchParams.get('page') - 1
          : 1;
        state.totalCount = action.payload.count;
        state.hasNextPage = !!action.payload.next;
        state.hasPreviousPage = !!action.payload.previous;
        state.totalPages = Math.ceil(action.payload.count / 10); // SWAPI returns 10 per page
      })
      .addCase(fetchCharacters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch characters';
      })
      // searchCharacters
      .addCase(searchCharacters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCharacters.fulfilled, (state, action) => {
        state.loading = false;
        state.characters = action.payload.results;
        state.searchTerm = action.payload.searchTerm;
        state.currentPage = 1;
        state.totalCount = action.payload.count;
        state.hasNextPage = !!action.payload.next;
        state.hasPreviousPage = false;
        state.totalPages = Math.ceil(action.payload.count / 10);
      })
      .addCase(searchCharacters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to search characters';
      });
  },
});

export const {
  clearCharacters,
  setSearchTerm,
  clearError,
  resetCharactersState,
} = charactersSlice.actions;

export default charactersSlice.reducer;

