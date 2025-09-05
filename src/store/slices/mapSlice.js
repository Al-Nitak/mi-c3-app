import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Map view state
  center: [0, 0], // Default center of the galaxy
  zoom: 2,

  // Vehicle locations (fictional coordinates for Star Wars galaxy)
  vehicleLocations: {},

  // Selected vehicle for popup
  selectedVehicle: null,

  // Map visibility
  isMapVisible: false,

  // Loading state
  loading: false,
  error: null,
};

// Generate fictional coordinates for vehicles based on their names
const generateVehicleLocation = (vehicleName, vehicleClass) => {
  // Create a hash from the vehicle name for consistent positioning
  let hash = 0;
  for (let i = 0; i < vehicleName.length; i++) {
    const char = vehicleName.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }

  // Use hash to generate coordinates within reasonable bounds
  const lat = ((hash % 180) - 90) + (Math.random() - 0.5) * 20; // -90 to 90 with some randomness
  const lng = (hash % 360) - 180 + (Math.random() - 0.5) * 30; // -180 to 180 with some randomness

  return [lat, lng];
};

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    // Map view actions
    setMapCenter: (state, action) => {
      state.center = action.payload;
    },

    setMapZoom: (state, action) => {
      state.zoom = action.payload;
    },

    // Vehicle location actions
    addVehicleLocation: (state, action) => {
      const { vehicleId, vehicle } = action.payload;
      if (!state.vehicleLocations[vehicleId]) {
        const location = generateVehicleLocation(vehicle.name, vehicle.vehicle_class);
        state.vehicleLocations[vehicleId] = {
          ...vehicle,
          location,
          id: vehicleId,
        };
      }
    },

    addMultipleVehicleLocations: (state, action) => {
      const vehicles = action.payload;
      vehicles.forEach(vehicle => {
        const vehicleId = vehicle.url.match(/\/(\d+)\/$/)?.[1];
        if (vehicleId && !state.vehicleLocations[vehicleId]) {
          const location = generateVehicleLocation(vehicle.name, vehicle.vehicle_class);
          state.vehicleLocations[vehicleId] = {
            ...vehicle,
            location,
            id: vehicleId,
          };
        }
      });
    },

    clearVehicleLocations: (state) => {
      state.vehicleLocations = {};
    },

    // Selected vehicle actions
    setSelectedVehicle: (state, action) => {
      state.selectedVehicle = action.payload;
    },

    clearSelectedVehicle: (state) => {
      state.selectedVehicle = null;
    },

    // Map visibility actions
    toggleMapVisibility: (state) => {
      state.isMapVisible = !state.isMapVisible;
    },

    setMapVisibility: (state, action) => {
      state.isMapVisible = action.payload;
    },

    // Loading actions
    setMapLoading: (state, action) => {
      state.loading = action.payload;
    },

    setMapError: (state, action) => {
      state.error = action.payload;
    },

    clearMapError: (state) => {
      state.error = null;
    },

    // Reset actions
    resetMapState: () => initialState,
  },
});

export const {
  setMapCenter,
  setMapZoom,
  addVehicleLocation,
  addMultipleVehicleLocations,
  clearVehicleLocations,
  setSelectedVehicle,
  clearSelectedVehicle,
  toggleMapVisibility,
  setMapVisibility,
  setMapLoading,
  setMapError,
  clearMapError,
  resetMapState,
} = mapSlice.actions;

export default mapSlice.reducer;
