import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import starWarsAPI from '../../services/api';

// Async thunks
export const fetchVehiclesForCharacter = createAsyncThunk(
  'vehicles/fetchVehiclesForCharacter',
  async (vehicleUrls, { rejectWithValue, getState }) => {
    try {
      // Extract vehicle IDs from URLs
      const vehicleIds = vehicleUrls.map(url => {
        const match = url.match(/\/(\d+)\/$/);
        return match ? match[1] : null;
      }).filter(Boolean);

      // Check if vehicles are already cached
      const state = getState();
      const cachedVehicles = vehicleIds.filter(id =>
        state.vehicles.vehiclesById[id]
      );

      const uncachedIds = vehicleIds.filter(id =>
        !state.vehicles.vehiclesById[id]
      );

      // Return cached vehicles immediately
      const result = { characterVehicles: [] };

      if (cachedVehicles.length > 0) {
        result.characterVehicles.push(
          ...cachedVehicles.map(id => state.vehicles.vehiclesById[id])
        );
      }

      // Fetch uncached vehicles
      if (uncachedIds.length > 0) {
        const vehiclePromises = uncachedIds.map(id => starWarsAPI.getVehicle(id));
        const vehicleResults = await Promise.allSettled(vehiclePromises);

        const newVehicles = vehicleResults
          .filter(result => result.status === 'fulfilled')
          .map(result => result.value);

        result.characterVehicles.push(...newVehicles);
        result.newVehicles = newVehicles;
      }

      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchAllVehicles = createAsyncThunk(
  'vehicles/fetchAllVehicles',
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const existingVehicles = Object.values(state.vehicles.vehiclesById);

      // If we already have all vehicles cached, return them
      if (existingVehicles.length >= 39) { // SWAPI has 39 vehicles total
        return { vehicles: existingVehicles };
      }

      // Fetch all vehicles from API
      const allVehicles = await starWarsAPI.getAllVehicles();

      return { vehicles: allVehicles };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  vehiclesById: {}, // Cache vehicles by ID
  loading: false,
  error: null,
  lastFetched: null,
};

const vehiclesSlice = createSlice({
  name: 'vehicles',
  initialState,
  reducers: {
    clearVehicles: (state) => {
      state.vehiclesById = {};
      state.loading = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    addVehicle: (state, action) => {
      const vehicle = action.payload;
      if (vehicle.url) {
        const id = vehicle.url.match(/\/(\d+)\/$/)?.[1];
        if (id) {
          state.vehiclesById[id] = vehicle;
        }
      }
    },
    resetVehiclesState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVehiclesForCharacter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVehiclesForCharacter.fulfilled, (state, action) => {
        state.loading = false;
        state.lastFetched = Date.now();

        // Cache new vehicles
        if (action.payload.newVehicles) {
          action.payload.newVehicles.forEach(vehicle => {
            if (vehicle.url) {
              const id = vehicle.url.match(/\/(\d+)\/$/)?.[1];
              if (id) {
                state.vehiclesById[id] = vehicle;
              }
            }
          });
        }
      })
      .addCase(fetchVehiclesForCharacter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch vehicles';
      })
      // fetchAllVehicles
      .addCase(fetchAllVehicles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllVehicles.fulfilled, (state, action) => {
        state.loading = false;
        state.lastFetched = Date.now();

        // Cache all vehicles
        action.payload.vehicles.forEach(vehicle => {
          if (vehicle.url) {
            const id = vehicle.url.match(/\/(\d+)\/$/)?.[1];
            if (id) {
              state.vehiclesById[id] = vehicle;
            }
          }
        });
      })
      .addCase(fetchAllVehicles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch all vehicles';
      });
  },
});

export const {
  clearVehicles,
  clearError,
  addVehicle,
  resetVehiclesState,
} = vehiclesSlice.actions;

export default vehiclesSlice.reducer;

