import Home from './Pages/Home';
import './css/App.css';
import Favorites from './Pages/Favorites';
import { Routes, Route } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext';
import NavBar from './components/NavBar';

function App() {
  return (
    <MovieProvider>
      <NavBar />
 <main className="main-content">
    <Routes>
       <Route path="/" element={<Home />} /> 
       <Route path="/Favorites" element={<Favorites />} /> 
   </Routes>
 </main>
 </MovieProvider>
  );
}

export default App
