import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { usarTema } from '../context/ThemeContext';
import { usarFavoritos } from '../context/FavoritesContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { tema, cambiarTema } = usarTema();
  const { favoritos } = usarFavoritos();
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span>🎬</span> CineVerse
        </Link>

        {/* Botón hamburguesa (móvil) */}
        <button
          className="hamburger"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          {menuAbierto ? '✕' : '☰'}
        </button>

        {/* Links de navegación */}
        <div className={`navbar-links ${menuAbierto ? 'open' : ''}`}>
          <NavLink to="/" onClick={() => setMenuAbierto(false)}>
            🏠 Inicio
          </NavLink>
          <NavLink to="/movies" onClick={() => setMenuAbierto(false)}>
            🎥 Películas
          </NavLink>
          <NavLink to="/favorites" onClick={() => setMenuAbierto(false)}>
            ❤️ Favoritos
          </NavLink>
          <NavLink to="/add-review" onClick={() => setMenuAbierto(false)}>
            ✍️ Reseñas
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuAbierto(false)}>
            ℹ️ About
          </NavLink>
        </div>

        {/* Botones derecha */}
        <div className="navbar-right">
          {/* Contador de favoritos */}
          <Link to="/favorites" className="favorites-badge">
            <button className="theme-toggle">❤️</button>
            {favoritos.length > 0 && (
              <span className="badge">{favoritos.length}</span>
            )}
          </Link>

          {/* Botón cambiar tema - onClick obligatorio */}
          <button className="theme-toggle" onClick={cambiarTema}>
            {tema === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;