import { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Avatar,
  IconButton,
  Chip,
  useTheme,
  useMediaQuery,
  Collapse,
  Divider
} from '@mui/material';
import {
  Favorite,
  ExpandMore,
  ExpandLess,
  Delete,
  DragIndicator
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addToFavorites, removeFromFavorites ,reorderFavorites} from '../store/slices/favoritesSlice';

const FavoritesWidget = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { favoriteCharacters, maxFavorites, favoritesCount } = useAppSelector(state => state.favorites);
  const isMobile = useMediaQuery('(max-width:960px)');

  const [expanded, setExpanded] = useState(!isMobile);
  const [draggedOver, setDraggedOver] = useState(false);
  const { canAddToFavorites } = useAppSelector(state => state.favorites);

  const handleToggleFavorite = (character) => {
    console.log("handleToggleFavorite", character)
    if (character.isFavorite) {
      dispatch(removeFromFavorites(character.url));
    } else {
      console.log("adding to favorites", character)
      dispatch(addToFavorites(character));
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDraggedOver(true);
  };

  const handleDragLeave = () => {
    setDraggedOver(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDraggedOver(false);

    try {
      const characterData = event.dataTransfer.getData('application/json');
      if (characterData) {
        // Character will be added to favorites via the existing logic
        // This is handled by the CharacterList component
        JSON.parse(characterData);
      }
    } catch (error) {
      console.error('Error processing dropped character:', error);
    }
  };

  const handleRemoveFavorite = (characterUrl) => {
    dispatch(removeFromFavorites(characterUrl));
  };

  const handleDragStart = (event, character, index) => {
    console.log('handleDragStart', character, index);
    event.dataTransfer.setData('application/json', JSON.stringify({
      ...character,
      source: 'favorites',
      sourceIndex: index
    }));
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOverItem = (event) => {
    console.log('handleDragOverItem', event);
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  const handleDropItem = (event, targetIndex) => {
    console.log('handleDropItem', event, targetIndex);
    event.preventDefault();

    try {
      const data = event.dataTransfer.getData('application/json');
      if (data) {
        const character= JSON.parse(data);
        const { source, sourceIndex } = character;
        handleToggleFavorite(character)
        if (source === 'favorites' && sourceIndex !== targetIndex) {
          dispatch(reorderFavorites({ sourceIndex, destinationIndex: targetIndex }));
        }
      }
    } catch (error) {
      console.error('Error reordering favorites:', error);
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

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Invalid Date';
    }
  };

  return (
    <Box
      sx={{
        width: { xs: '100%', lg: 320 },
        position: { xs: 'static', lg: 'sticky' },
        top: 24,
        alignSelf: 'flex-start',
      }}
    >
      <Paper
        elevation={draggedOver ? 8 : 2}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        sx={{
          p: 2,
          backgroundColor: draggedOver ? 'action.hover' : 'background.paper',
          border: draggedOver ? `2px dashed ${theme.palette.primary.main}` : 'none',
          transition: 'all 0.3s ease',
          minHeight: 200,
        }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Favorite sx={{ color: 'secondary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Favorites
          </Typography>
          <Chip
            label={`${favoritesCount}/${maxFavorites}`}
            size="small"
            color={favoritesCount >= maxFavorites ? 'warning' : 'primary'}
            variant="outlined"
          />
          <IconButton
            size="small"
            onClick={() => setExpanded(!expanded)}
            sx={{ ml: 1 }}
          >
            {expanded ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>

        {/* Drop Zone Message */}
        {favoritesCount === 0 && (
          <Box
            sx={{
              textAlign: 'center',
              py: 4,
              border: `2px dashed ${theme.palette.divider}`,
              borderRadius: 1,
              backgroundColor: 'action.hover',
            }}

            onDrop={(e)=>{
              e.preventDefault();
              const data = e.dataTransfer.getData('application/json');
              console.log("transfer drop data ",data)
              const character= JSON.parse(data);
              handleToggleFavorite(character)


            }}


          >
            <Favorite sx={{ fontSize: 48, color: 'action.disabled', mb: 1 }} />
            <Typography variant="body2" color="text.secondary">
              Drag characters here to add to favorites
            </Typography>
          </Box>
        )}

        {/* Favorites List */}
        <Collapse in={expanded}>
          <Box sx={{ mt: 2 }}>
            {favoriteCharacters.map((character, index) => (
              <Box
                key={character.url}
                draggable
                onDragStart={(e) => handleDragStart(e, character, index)}
                onDragOver={(e) => handleDragOverItem(e, index)}
                onDrop={(e) => handleDropItem(e, index)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  p: 1.5,
                  mb: 1,
                  borderRadius: 1,
                  backgroundColor: 'background.default',
                  cursor: 'grab',
                  '&:active': {
                    cursor: 'grabbing',
                  },
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <DragIndicator sx={{ color: 'action.disabled', mr: 1, fontSize: 20 }} />

                <Avatar
                  sx={{
                    bgcolor: 'secondary.main',
                    mr: 1.5,
                    width: 32,
                    height: 32,
                  }}
                >
                  {getGenderIcon(character.gender)}
                </Avatar>

                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="body2" noWrap sx={{ fontWeight: 500 }}>
                    {character.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Added {formatDate(character.addedAt)}
                  </Typography>
                </Box>

                <IconButton
                  size="small"
                  onClick={() => handleRemoveFavorite(character.url)}
                  sx={{ color: 'error.main' }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Box>
            ))}
          </Box>
        </Collapse>

        {/* Footer */}
        {favoritesCount > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="caption" color="text.secondary" align="center">
              Drag to reorder favorites • Click to remove
            </Typography>
          </>
        )}
      </Paper>
    </Box>
  );
};

export default FavoritesWidget;
