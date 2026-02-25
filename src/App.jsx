import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Componentes
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Páginas
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetail from './pages/MovieDetail';
import Favorites from './pages/Favorites';
import AddReview from './pages/AddReview';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="app">
        {/* Navbar en todas las páginas */}
        <Navbar />

        {/* Contenido principal - React Router */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/add-review" element={<AddReview />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* Footer en todas las páginas */}
        <Footer />

        {/* Notificaciones Toast */}
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          theme="colored"
        />
      </div>
    </Router>
  );
}

export default App;
