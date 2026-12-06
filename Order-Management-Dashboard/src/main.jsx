import React, { useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App.jsx';
import './styles.css';

function Root() {
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('dashboard-theme') || 'dark');
  const theme = useMemo(() => createTheme({
    palette: {
      mode: themeMode,
      primary: { main: '#43b987' },
      background: themeMode === 'dark'
        ? { default: '#090b0a', paper: '#111412' }
        : { default: '#f3f5f2', paper: '#ffffff' },
      text: themeMode === 'dark'
        ? { primary: '#f1f3ef', secondary: '#8c9690' }
        : { primary: '#18221c', secondary: '#65736a' },
      success: { main: '#43b987' },
      warning: { main: '#d99237' },
      error: { main: '#d96565' }
    },
    typography: {
      fontFamily: '"DM Sans", sans-serif',
      h1: { fontFamily: '"Space Grotesk", sans-serif' },
      h2: { fontFamily: '"Space Grotesk", sans-serif' },
      h3: { fontFamily: '"Space Grotesk", sans-serif' },
      h4: { fontFamily: '"Space Grotesk", sans-serif' },
      h5: { fontFamily: '"Space Grotesk", sans-serif' },
      h6: { fontFamily: '"Space Grotesk", sans-serif' },
      button: { textTransform: 'none', fontWeight: 600 }
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: { styleOverrides: { root: { borderRadius: 9 } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 9 } } }
    }
  }), [themeMode]);

  const toggleTheme = () => setThemeMode(current => {
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('dashboard-theme', next);
    return next;
  });

  return <ThemeProvider theme={theme}>
    <CssBaseline />
    <App themeMode={themeMode} onToggleTheme={toggleTheme}/>
  </ThemeProvider>;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><Root /></React.StrictMode>
);
