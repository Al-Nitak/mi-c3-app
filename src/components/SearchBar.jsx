import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  Typography
} from '@mui/material';
import { Search, Clear } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { searchCharacters, setSearchTerm, clearCharacters, fetchCharacters } from '../store/slices/charactersSlice';
import { setSearchFocused } from '../store/slices/uiSlice';

const SearchBar = () => {
  const dispatch = useAppDispatch();
  const { searchTerm, loading } = useAppSelector(state => state.characters);
  const { searchFocused } = useAppSelector(state => state.ui);

  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(localSearchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearchTerm]);

  // Perform search when debounced term changes
  useEffect(() => {
    if (debouncedSearchTerm.trim()) {
      dispatch(searchCharacters(debouncedSearchTerm.trim()));
    } else if (debouncedSearchTerm === '' && searchTerm) {
      // Clear search and fetch initial characters
        // dispatch(clearCharacters());
        // dispatch(setSearchTerm(''));
        dispatch(fetchCharacters({ search: '', page: 1 }));
    }
  }, [debouncedSearchTerm, dispatch, searchTerm]);

  // Update local state when Redux state changes
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  const handleSearchChange = (event) => {
    setLocalSearchTerm(event.target.value);
  };

  const handleClearSearch = () => {
    setLocalSearchTerm('');
    // dispatch(clearCharacters());
    // dispatch(setSearchTerm(''));
    dispatch(fetchCharacters({ search: '', page: 1 }));
  };

  const handleSearchFocus = () => {
    dispatch(setSearchFocused(true));
  };

  const handleSearchBlur = () => {
    dispatch(setSearchFocused(false));
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Paper
        elevation={searchFocused ? 8 : 2}
        sx={{
          transition: 'all 0.3s ease',
          p: 2,
          backgroundColor: 'background.paper',
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, color: 'text.primary' }}>
          Search Characters
        </Typography>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search for characters (e.g., 'Luke', 'Darth')"
          value={localSearchTerm}
          onChange={handleSearchChange}
          onFocus={handleSearchFocus}
          onBlur={handleSearchBlur}
          disabled={loading}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search color="action" />
              </InputAdornment>
            ),
            endAdornment: localSearchTerm && (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleClearSearch}
                  edge="end"
                  size="small"
                  disabled={loading}
                >
                  <Clear />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'primary.main',
                borderWidth: 2,
              },
            },
          }}
        />
        {localSearchTerm && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, fontStyle: 'italic' }}
          >
            {loading ? 'Searching...' : `Searching for: "${localSearchTerm}"`}
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default SearchBar;

