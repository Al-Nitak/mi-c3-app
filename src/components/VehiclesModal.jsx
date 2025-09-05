import { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  useTheme
} from '@mui/material';
import { DirectionsCar, Close } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { closeVehiclesModal } from '../store/slices/uiSlice';
import { fetchVehiclesForCharacter } from '../store/slices/vehiclesSlice';
import { addMultipleVehicleLocations } from '../store/slices/mapSlice';
import { useVehiclesForCharacter } from '../store/hooks';
import VehicleSkeleton from './VehicleSkeleton';

const VehiclesModal = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { isOpen, characterId, characterName, vehiclesCount } = useAppSelector(state => state.ui.vehiclesModal);
  const { loading, error } = useAppSelector(state => state.vehicles);

  // Get character data to access vehicle URLs
  const character = useAppSelector(state =>
    state.characters.characters.find(char => char.url.includes(`/${characterId}/`))
  );

  // Fetch vehicles when modal opens
  useEffect(() => {
    if (isOpen && characterId && character?.vehicles) {
      dispatch(fetchVehiclesForCharacter(character.vehicles));
    }
  }, [isOpen, characterId, character?.vehicles, dispatch]);

  // Get vehicles from store
  const characterVehicles = useVehiclesForCharacter(character?.vehicles || []);

  // Add vehicles to map when they're loaded
  useEffect(() => {
    if (characterVehicles.length > 0) {
      dispatch(addMultipleVehicleLocations(characterVehicles));
    }
  }, [characterVehicles, dispatch]);



  const handleClose = () => {
    dispatch(closeVehiclesModal());
  };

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
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          backgroundColor: 'background.paper',
        }
      }}
    >
      <DialogTitle sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pb: 1
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <DirectionsCar sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6">
            Vehicles - {characterName}
          </Typography>
        </Box>
        <Button
          onClick={handleClose}
          startIcon={<Close />}
          size="small"
          variant="outlined"
        >
          Close
        </Button>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {loading && (
          <Box sx={{ py: 2 }}>
            <VehicleSkeleton count={vehiclesCount} />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && characterVehicles.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <DirectionsCar sx={{ fontSize: 64, color: 'action.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No Vehicles Found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This character doesn't have any vehicles associated with them.
            </Typography>
          </Box>
        )}

        {!loading && !error && characterVehicles.length > 0 && (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Found {characterVehicles.length} vehicle{characterVehicles.length !== 1 ? 's' : ''} for {characterName}
            </Typography>

            <Grid container spacing={2}>
              {characterVehicles.map((vehicle, index) => (
                <Grid item xs={12} sm={6} key={vehicle.url || index}>
                  <Card
                    sx={{
                      height: '100%',
                      transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: theme.palette.mode === 'dark'
                          ? '0 8px 25px rgba(0,0,0,0.5)'
                          : '0 8px 25px rgba(0,0,0,0.1)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2 }}>
                      {/* Vehicle Header */}
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Box sx={{
                          fontSize: 32,
                          mr: 1.5,
                          filter: 'grayscale(0.2)',
                        }}>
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
                      </Box>

                      {/* Vehicle Details */}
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
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </DialogContent>

      {/* <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} variant="contained">
          Close
        </Button>
      </DialogActions> */}
    </Dialog>
  );
};

export default VehiclesModal;
