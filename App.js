import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import PrivateRoute from './components/common/PrivateRoute';
import routes from './routes';

const theme = createTheme({
  palette: {
    primary: {
      main: '#4caf50', // Green for environmental theme
    },
    secondary: {
      main: '#ff9800', // Orange for rewards
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppProvider>
          <Router>
            <Header />
            <main style={{ minHeight: '80vh', padding: '20px 0' }}>
              <Routes>
                {routes.map((route) => (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={
                      route.private ? (
                        <PrivateRoute>
                          <route.element />
                        </PrivateRoute>
                      ) : (
                        <route.element />
                      )
                    }
                  />
                ))}
              </Routes>
            </main>
            <Footer />
          </Router>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;