import { createTheme } from '@mui/material/styles';
import { THEME_CONFIG, STAR_WARS_COLORS } from './constants';

// Create theme configuration function
export const createAppTheme = (mode = 'dark') => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: THEME_CONFIG.colors.primary,
      },
      secondary: {
        main: THEME_CONFIG.colors.secondary,
      },
      background: {
        default: isDark ? THEME_CONFIG.colors.dark.background : THEME_CONFIG.colors.light.background,
        paper: isDark ? THEME_CONFIG.colors.dark.paper : THEME_CONFIG.colors.light.paper,
      },
    },
    typography: THEME_CONFIG.typography,
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            transition: THEME_CONFIG.transitions.card,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: isDark
                ? THEME_CONFIG.shadows.card.dark
                : THEME_CONFIG.shadows.card.light,
            },
          },
        },
      },
    },
  });
};

// Create Star Wars themed variant
export const createStarWarsTheme = (mode = 'dark') => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: STAR_WARS_COLORS.primary, // Gold
      },
      secondary: {
        main: STAR_WARS_COLORS.secondary, // Red
      },
      background: {
        default: isDark ? STAR_WARS_COLORS.dark : STAR_WARS_COLORS.light,
        paper: isDark ? '#1a1a1a' : '#f8f8f8',
      },
    },
    typography: {
      ...THEME_CONFIG.typography,
      fontFamily: '"Star Wars", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            transition: THEME_CONFIG.transitions.card,
            border: `1px solid ${STAR_WARS_COLORS.accent}`,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: `0 8px 25px ${STAR_WARS_COLORS.primary}40`,
            },
          },
        },
      },
    },
  });
};

// Export default theme
export default createAppTheme;
