import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Avatar,
  IconButton
} from '@mui/material';
import { DirectionsCar, Favorite, FavoriteBorder } from '@mui/icons-material';

const CharacterCard = ({
  character,
  onToggleFavorite,
  onShowVehicles,
  onDragStart
}) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Invalid Date';
    }
  };

  const getGenderIcon = (gender) => {
    switch (gender?.toLowerCase()) {
      case 'male':
        return '👨';
      case 'female':
        return '👩';
      case 'n/a':
        return '🤖';
      default:
        return '❓';
    }
  };

  const getHeightColor = (height) => {
    const heightNum = parseInt(height);
    if (heightNum < 150) return 'info';
    if (heightNum > 200) return 'warning';
    return 'success';
  };

  const getMassColor = (mass) => {
    const massNum = parseInt(mass);
    if (massNum < 50) return 'info';
    if (massNum > 100) return 'warning';
    return 'success';
  };

  return (
    <Card
      draggable={!character.isFavorite}
      onDragStart={(e) => onDragStart(e, character)}
      sx={{
        height: '100%',
        minWidth: '300px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'grab',
        '&:active': {
          cursor: 'grabbing',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Character Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: character.isFavorite ? 'secondary.main' : 'primary.main',
              mr: 1,
              width: 40,
              height: 40,
            }}
          >
            {getGenderIcon(character.gender)}
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="div" noWrap>
              {character.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {character.gender || 'Unknown'}
            </Typography>
          </Box>
          <IconButton
            size="small"
            onClick={() => onToggleFavorite(character)}
            sx={{
              color: character.isFavorite ? 'secondary.main' : 'action.disabled',
              cursor: character.isFavorite ? 'url(heart-crack.svg), pointer' : 'url(heart-plus.svg), pointer',
              '&:active': {
                cursor: 'move',
              },
            }}
          >
            {character.isFavorite ? <Favorite /> : <FavoriteBorder />}
          </IconButton>
        </Box>

        {/* Character Details */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Height:
            </Typography>
            <Chip
              label={`${character.height || 'Unknown'} cm`}
              size="small"
              color={getHeightColor(character.height)}
              variant="outlined"
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Mass:
            </Typography>
            <Chip
              label={`${character.mass || 'Unknown'} kg`}
              size="small"
              color={getMassColor(character.mass)}
              variant="outlined"
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Last Edited:
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
              {formatDate(character.edited)}
            </Typography>
          </Box>
        </Box>

        {/* Action Button */}
        <Button
          fullWidth
          variant="outlined"
          startIcon={<DirectionsCar />}
          onClick={() => onShowVehicles(character)}
          disabled={!character.vehicles || character.vehicles.length === 0}
          sx={{
            mt: 'auto',
            borderColor: 'primary.main',
            '&:hover': {
              borderColor: 'primary.dark',
              backgroundColor: 'primary.main',
              color: 'white',
            },
          }}
        >
          Show Vehicles ({character.vehicles?.length || 0})
        </Button>
      </CardContent>
    </Card>
  );
};

export default CharacterCard;

