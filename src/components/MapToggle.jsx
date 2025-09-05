import { Box, Button, Typography, Chip, CircularProgress } from '@mui/material';
import { Map, MapsHomeWorkSharp } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useMap } from '../store/hooks';
import { toggleMapVisibility } from '../store/slices/mapSlice';
import { fetchAllVehicles } from '../store/slices/vehiclesSlice';

const MapToggle = () => {
  const dispatch = useAppDispatch();
  const { isMapVisible, vehicleLocations } = useMap();
  const { loading } = useAppSelector(state => state.vehicles);

  const handleToggleMap = () => {
    dispatch(toggleMapVisibility());

    // If we're showing the map and don't have many vehicles, fetch all vehicles
    if (!isMapVisible && Object.keys(vehicleLocations).length < 10) {
      dispatch(fetchAllVehicles());
    }
  };

  const vehicleCount = Object.keys(vehicleLocations).length;

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" sx={{ color: 'text.primary' }}>
          Vehicle Map
        </Typography>
        <Chip
          label={`${vehicleCount} vehicles`}
          size="small"
          color="primary"
          variant="outlined"
        />
      </Box>

      <Button
        variant={isMapVisible ? "contained" : "outlined"}
        startIcon={isMapVisible ? <MapsHomeWorkSharp /> : <Map />}
        onClick={handleToggleMap}
        disabled={loading}
        fullWidth
        sx={{
          py: 1.5,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-1px)',
          },
        }}
      >
        {loading ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CircularProgress size={16} />
            Loading vehicles...
          </Box>
        ) : (
          isMapVisible ? 'Hide Map' : 'Show Vehicle Map'
        )}
      </Button>

      {vehicleCount === 0 && !loading && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center', fontStyle: 'italic' }}>
          Open vehicle details to see them on the map
        </Typography>
      )}
    </Box>
  );
};

export default MapToggle;
