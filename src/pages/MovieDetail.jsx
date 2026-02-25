import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { obtenerDetallePelicula, obtenerUrlImagen } from '../services/api';
import { usarFavoritos } from '../context/FavoritesContext';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/MovieDetail.css';

const MovieDetail = () => {
    const { id } = useParams(); // Obtener ID de la URL
    const navegar = useNavigate();
    const { agregarFavorito, eliminarFavorito, esFavorito } = usarFavoritos();

    // useState
    const [pelicula, setPelicula] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    const esFav = pelicula ? esFavorito(pelicula.id) : false;

    // useEffect - Cargar detalle cuando cambie el ID
    useEffect(() => {
        const cargarDetalle = async () => {
            try {
                setCargando(true);
                const datos = await obtenerDetallePelicula(id);
                setPelicula(datos);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        cargarDetalle();
        window.scrollTo(0, 0); // Scroll arriba al entrar
    }, [id]);

    // onClick - Añadir/quitar favoritos con toast
    const manejarFavorito = () => {
        if (esFav) {
            eliminarFavorito(pelicula.id);
            toast.info('❌ Eliminada de favoritos');
        } else {
            agregarFavorito(pelicula);
            toast.success('❤️ Añadida a favoritos');
        }
    };

    if (cargando) return <LoadingSpinner mensaje="Cargando película..." />;
    if (error) return (
        <div className="error-container">
            <p>❌ {error}</p>
            <button className="btn-primary" onClick={() => navegar('/movies')}>
                Volver a películas
            </button>
        </div>
    );
    if (!pelicula) return null;

    return (
        <motion.div
            className="movie-detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Botón volver */}
            <button className="back-button" onClick={() => navegar(-1)}>
                ← Volver
            </button>

            {/* Header: poster + info */}
            <div className="movie-detail-header">
                <motion.img
                    className="movie-detail-poster"
                    src={obtenerUrlImagen(pelicula.poster_path)}
                    alt={pelicula.title}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                />

                <div className="movie-detail-info">
                    <h1>{pelicula.title}</h1>
                    {pelicula.tagline && (
                        <p className="movie-detail-tagline">"{pelicula.tagline}"</p>
                    )}

                    {/* Metadatos */}
                    <div className="movie-detail-meta">
                        <span className="meta-item">⭐ {pelicula.vote_average?.toFixed(1)}</span>
                        <span className="meta-item">📅 {pelicula.release_date}</span>
                        <span className="meta-item">⏱️ {pelicula.runtime} min</span>
                        <span className="meta-item">🗳️ {pelicula.vote_count} votos</span>
                    </div>

                    {/* Géneros */}
                    <div className="movie-detail-genres">
                        {pelicula.genres?.map((genero) => (
                            <span key={genero.id} className="genre-tag">{genero.name}</span>
                        ))}
                    </div>

                    {/* Sinopsis */}
                    <div className="movie-detail-overview">
                        <h2>📖 Sinopsis</h2>
                        <p>{pelicula.overview || 'Sin descripción disponible.'}</p>
                    </div>

                    {/* Botones de acción */}
                    <div className="movie-detail-actions">
                        <button
                            className={esFav ? 'btn-secondary' : 'btn-primary'}
                            onClick={manejarFavorito}
                        >
                            {esFav ? '💔 Quitar de favoritos' : '❤️ Añadir a favoritos'}
                        </button>
                        <button
                            className="btn-secondary"
                            onClick={() => navegar('/add-review')}
                        >
                            ✍️ Escribir reseña
                        </button>
                    </div>
                </div>
            </div>

            {/* Reparto */}
            {pelicula.credits?.cast?.length > 0 && (
                <div className="movie-detail-cast">
                    <h2>🎭 Reparto</h2>
                    <div className="cast-grid">
                        {pelicula.credits.cast.slice(0, 8).map((actor) => (
                            <div key={actor.id} className="cast-card">
                                <img
                                    src={obtenerUrlImagen(actor.profile_path, 'w185')}
                                    alt={actor.name}
                                />
                                <p className="cast-name">{actor.name}</p>
                                <p className="cast-character">{actor.character}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default MovieDetail;
