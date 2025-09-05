import { useEffect } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Container,
  Typography,
  AppBar,
  Toolbar,
  IconButton,
  useMediaQuery
} from '@mui/material';
import { Brightness4, Brightness7, Menu } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchCharacters } from './store/slices/charactersSlice';
import { toggleTheme, setBreakpoint } from './store/slices/uiSlice';
import CharacterList from './components/CharacterList';
import SearchBar from './components/SearchBar';
import FavoritesWidget from './components/FavoritesWidget';
import VehiclesModal from './components/VehiclesModal';
import Pagination from './components/Pagination';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorAlert from './components/ErrorAlert';
import MapToggle from './components/MapToggle';
import StarWarsMap from './components/StarWarsMap';
import { createAppTheme } from './theme';
import './App.css';

function App() {
  const dispatch = useAppDispatch();
  const { theme, globalLoading, globalError } = useAppSelector(state => state.ui);
  const { characters, loading, error } = useAppSelector(state => state.characters);

  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(min-width:601px) and (max-width:960px)');
  const isDesktop = useMediaQuery('(min-width:961px)');

  // Set breakpoint based on screen size
  useEffect(() => {
    if (isMobile) {
      dispatch(setBreakpoint('mobile'));
    } else if (isTablet) {
      dispatch(setBreakpoint('tablet'));
    } else if (isDesktop) {
      dispatch(setBreakpoint('desktop'));
    }
  }, [isMobile, isTablet, isDesktop, dispatch]);

  // Fetch initial characters on mount
  useEffect(() => {
    dispatch(fetchCharacters({ page: 1 }));
  }, [dispatch]);

  // Create theme based on Redux state
  const muiTheme = createAppTheme(theme);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', minWidth: '100vw' }}>
        {/* App Bar */}
        <AppBar position="static" elevation={0}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              🌟 Star Wars Universe
            </Typography>
            <IconButton
              color="inherit"
              onClick={() => dispatch(toggleTheme())}
              sx={{ mr: 1 }}
            >
              {theme === 'dark' ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Container maxWidth="xl" sx={{ flexGrow: 1, py: 3 }}>
          <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', lg: 'row' } }}>
            {/* Main Content Area */}
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              {/* Search Bar */}
              <SearchBar />

              {/* Map Toggle */}
              <MapToggle />

              {/* Map */}
              <StarWarsMap />

              {/* Loading and Error States */}
              {globalLoading && <LoadingSpinner />}
              {globalError && <ErrorAlert message={globalError} />}

              {/* Character List */}
              <CharacterList />
              {!loading && characters.length > 0 && <Pagination />}

              {/* Empty State */}
              {!loading && characters.length === 0 && !error && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" color="text.secondary">
                    No characters found. Try adjusting your search.
                  </Typography>
                </Box>
              )}
            </Box>

            {/* Favorites Widget */}
            <FavoritesWidget />
          </Box>
        </Container>

        {/* Vehicles Modal */}
        <VehiclesModal />
      </Box>
    </ThemeProvider>
  );
}

export default App;
