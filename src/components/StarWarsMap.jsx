import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Box, Typography, Chip, Paper, IconButton, useTheme } from '@mui/material';
import { DirectionsCar, Close } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { useMap as useMapState, useVehicleLocations, useSelectedVehicle } from '../store/hooks';
import { setSelectedVehicle, clearSelectedVehicle, addMultipleVehicleLocations } from '../store/slices/mapSlice';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom vehicle icon
const createVehicleIcon = (vehicleClass) => {
  const className = vehicleClass?.toLowerCase() || '';
  let iconColor = '#1976d2'; // Default blue

  if (className.includes('fighter') || className.includes('starfighter')) {
    iconColor = '#d32f2f'; // Red for fighters
  } else if (className.includes('transport') || className.includes('freighter')) {
    iconColor = '#1976d2'; // Blue for transports
  } else if (className.includes('bomber')) {
    iconColor = '#ed6c02'; // Orange for bombers
  } else if (className.includes('shuttle')) {
    iconColor = '#2e7d32'; // Green for shuttles
  }

  return new Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${iconColor}">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    `)}`,
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

// Map event handlers component
const MapEvents = () => {
  const map = useMap();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleMapClick = () => {
      dispatch(clearSelectedVehicle());
    };

    map.on('click', handleMapClick);

    return () => {
      map.off('click', handleMapClick);
    };
  }, [map, dispatch]);

  return null;
};

// Vehicle marker component
const VehicleMarker = ({ vehicle }) => {
  const dispatch = useAppDispatch();
  const selectedVehicle = useSelectedVehicle();
  const theme = useTheme();

  const handleMarkerClick = () => {
    dispatch(setSelectedVehicle(vehicle));
  };

  const isSelected = selectedVehicle?.id === vehicle.id;

  const getVehicleClassColor = (vehicleClass) => {
    if (!vehicleClass) return 'default';

    const className = vehicleClass.toLowerCase();
    if (className.includes('fighter') || className.includes('starfighter')) return 'error';
    if (className.includes('transport') || className.includes('freighter')) return 'info';
    if (className.includes('bomber')) return 'warning';
    if (className.includes('shuttle')) return 'success';
    return 'default';
  };

  const formatManufacturer = (manufacturer) => {
    if (!manufacturer) return 'Unknown';
    return manufacturer.split(',').map(m => m.trim()).join(', ');
  };

  const getVehicleIcon = (vehicleClass) => {
    if (!vehicleClass) return '🚗';

    const className = vehicleClass.toLowerCase();
    if (className.includes('fighter') || className.includes('starfighter')) return '🚀';
    if (className.includes('transport') || className.includes('freighter')) return '🚛';
    if (className.includes('bomber')) return '💣';
    if (className.includes('shuttle')) return '🚁';
    return '🚗';
  };

  return (
    <Marker
      position={vehicle.location}
      icon={createVehicleIcon(vehicle.vehicle_class)}
      eventHandlers={{
        click: handleMarkerClick,
      }}
    >
      <Popup>
        <Paper
          sx={{
            p: 2,
            minWidth: 250,
            backgroundColor: theme.palette.background.paper,
            border: isSelected ? `2px solid ${theme.palette.primary.main}` : 'none',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Box sx={{ fontSize: 24, mr: 1 }}>
              {getVehicleIcon(vehicle.vehicle_class)}
            </Box>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" component="div" noWrap>
                {vehicle.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {vehicle.model}
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={() => dispatch(clearSelectedVehicle())}
              sx={{ color: 'action.disabled' }}
            >
              <Close fontSize="small" />
            </IconButton>
          </Box>

          <Box sx={{ space: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Class:
              </Typography>
              <Chip
                label={vehicle.vehicle_class || 'Unknown'}
                size="small"
                color={getVehicleClassColor(vehicle.vehicle_class)}
                variant="outlined"
              />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Manufacturer:
              </Typography>
              <Typography variant="body2" sx={{ maxWidth: '60%', textAlign: 'right' }}>
                {formatManufacturer(vehicle.manufacturer)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Length:
              </Typography>
              <Typography variant="body2">
                {vehicle.length || 'Unknown'} m
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Crew:
              </Typography>
              <Typography variant="body2">
                {vehicle.crew || 'Unknown'}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">
                Passengers:
              </Typography>
              <Typography variant="body2">
                {vehicle.passengers || 'Unknown'}
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Popup>
    </Marker>
  );
};

// Main map component
const StarWarsMap = () => {
  const dispatch = useAppDispatch();
  const { center, zoom, isMapVisible } = useMapState();
  const vehicleLocations = useVehicleLocations();
  const { vehiclesById, loading } = useAppSelector(state => state.vehicles);

  // Add vehicle locations when vehicles are loaded
  useEffect(() => {
    const vehicles = Object.values(vehiclesById);
    if (vehicles.length > 0) {
      dispatch(addMultipleVehicleLocations(vehicles));
    }
  }, [vehiclesById, dispatch]);

  if (!isMapVisible) {
    return null;
  }

  return (
    <Box sx={{ height: '600px', width: '100%', borderRadius: 2, overflow: 'hidden' }}>
      {loading && (
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 1000,
          borderRadius: 2
        }}>
          <Typography variant="h6" color="white">
            Loading vehicles...
          </Typography>
        </Box>
      )}

      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        boxZoom={true}
        keyboard={true}
        dragging={true}
        animate={true}
        easeLinearity={0.35}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapEvents />

        {Object.values(vehicleLocations).map((vehicle) => (
          <VehicleMarker key={vehicle.id} vehicle={vehicle} />
        ))}
      </MapContainer>
    </Box>
  );
};

export default StarWarsMap;
