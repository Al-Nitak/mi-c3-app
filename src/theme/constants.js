// Theme configuration constants
export const THEME_CONFIG = {
  colors: {
    primary: '#1976d2',
    secondary: '#dc004e',
    dark: {
      background: '#121212',
      paper: '#1e1e1e',
    },
    light: {
      background: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
  },
  transitions: {
    card: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  },
  shadows: {
    card: {
      dark: '0 8px 25px rgba(0,0,0,0.5)',
      light: '0 8px 25px rgba(0,0,0,0.1)',
    },
  },
};

// Star Wars themed colors
export const STAR_WARS_COLORS = {
  primary: '#ffd700', // Gold
  secondary: '#c41e3a', // Red
  accent: '#00bfff', // Blue
  dark: '#000000',
  light: '#ffffff',
};

// Breakpoints
export const BREAKPOINTS = {
  mobile: 600,
  tablet: 960,
  desktop: 1200,
};
