import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container, Box } from '@mui/material';
import Header from './components/Header';
import SearchPage from './pages/SearchPage';
import SubmitPage from './pages/SubmitPage';
import StatsPage from './pages/StatsPage';
import AdminPage from './pages/AdminPage';  // 确保这行存在
import { ArticlesProvider } from './context/ArticlesContext';

function App() {
  return (
    <ArticlesProvider>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <Box component="main" sx={{ flexGrow: 1, py: 3 }}>
          <Container maxWidth="xl">
            <Routes>
              <Route path="/" element={<SearchPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/submit" element={<SubmitPage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="/admin" element={<AdminPage />} />  {/* 确保这行存在 */}
            </Routes>
          </Container>
        </Box>
      </Box>
    </ArticlesProvider>
  );
}

export default App;