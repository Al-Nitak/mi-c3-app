import {
  Grid,
  Box,
  Typography
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { useCharactersWithFavorites } from '../store/hooks';
import { openVehiclesModal } from '../store/slices/uiSlice';
import { addToFavorites, removeFromFavorites } from '../store/slices/favoritesSlice';
import CharacterSkeleton from './CharacterSkeleton';
import CharacterCard from './CharacterCard';

const CharacterList = () => {
  const dispatch = useAppDispatch();
  const charactersWithFavorites = useCharactersWithFavorites();
  const { loading } = useAppSelector(state => state.characters);

  const handleShowVehicles = (character) => {
    const characterId = character.url.match(/\/(\d+)\/$/)?.[1];
    if (characterId) {
      dispatch(openVehiclesModal({
        characterId,
        characterName: character.name,
        vehiclesCount : character.vehicles?.length || 0
      }));
    }
  };

  const handleToggleFavorite = (character) => {
    if (character.isFavorite) {
      dispatch(removeFromFavorites(character.url));
    } else {
      dispatch(addToFavorites(character));
    }
  };

  const handleDragStart = (event, character) => {
    event.dataTransfer.setData('application/json', JSON.stringify(character));
    event.dataTransfer.effectAllowed = 'move';
  };



  return (
    <Box sx={{ mb: 3}}>
      <Typography variant="h5" sx={{ mb: 2, color: 'text.primary' }}>
        Characters ({charactersWithFavorites.length})
      </Typography>
      <Grid container style={{ justifyContent: 'center'}} spacing={3}>

      {loading ? (
        <CharacterSkeleton count={charactersWithFavorites.length > 0 ? 8 : 12} />
      ) : (
        <>
        {charactersWithFavorites.map((character) => (
            <Grid  item xs={12} sm={6} md={4} lg={3} key={character.url}>
              <CharacterCard
                character={character}
                onToggleFavorite={handleToggleFavorite}
                onShowVehicles={handleShowVehicles}
                onDragStart={handleDragStart}
              />
              </Grid>
            ))}
            </>
      )}
              </Grid>

    </Box>
  );
};

export default CharacterList;

