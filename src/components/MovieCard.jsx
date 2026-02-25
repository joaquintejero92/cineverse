import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usarFavoritos } from '../context/FavoritesContext';
import { obtenerUrlImagen } from '../services/api';
import '../styles/MovieCard.css';

const MovieCard = ({ pelicula }) => {
  const navegar = useNavigate();
  const { agregarFavorito, eliminarFavorito, esFavorito } = usarFavoritos();
  const [hover, setHover] = useState(false);

  const esFav = esFavorito(pelicula.id);

  // onClick - Navegar al detalle
  const manejarClick = () => {
    navegar(`/movie/${pelicula.id}`);
  };

  // onClick - Añadir/quitar favorito
  const manejarFavorito = (e) => {
    e.stopPropagation(); // Evitar que navegue al detalle
    if (esFav) {
      eliminarFavorito(pelicula.id);
    } else {
      agregarFavorito(pelicula);
    }
  };

  return (
    <motion.div
      className="movie-card"
      onClick={manejarClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Botón favorito */}
      <button
        className={`favorite-btn ${esFav ? 'active' : ''}`}
        onClick={manejarFavorito}
      >
        {esFav ? '❤️' : '🤍'}
      </button>

      {/* Imagen del poster */}
      <img
        className="movie-card-image"
        src={obtenerUrlImagen(pelicula.poster_path)}
        alt={pelicula.title}
        loading="lazy"
      />

      {/* Info de la película */}
      <div className="movie-card-info">
        <h3 className="movie-card-title">{pelicula.title}</h3>
        <div className="movie-card-meta">
          <span className="movie-card-year">
            {pelicula.release_date?.split('-')[0] || 'N/A'}
          </span>
          <span className="movie-card-rating">
            ⭐ {pelicula.vote_average?.toFixed(1)}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;