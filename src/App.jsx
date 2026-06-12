import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GamePage from './pages/GamePage';
import ContributePage from './pages/ContributePage';

// Initialize Firebase (imports and initializes on app load)
import './lib/firebase';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/games/:gameId" element={<GamePage />} />
        <Route path="/contribute" element={<ContributePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
