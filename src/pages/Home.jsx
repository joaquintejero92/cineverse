import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { obtenerPeliculasTendencia } from '../services/api';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/Home.css';

const Home = () => {
    // useState para la lista de películas
    const [tendencias, setTendencias] = useState([]);
    // useState para el estado de carga
    const [cargando, setCargando] = useState(true);
    // useState para errores
    const [error, setError] = useState(null);

    // useEffect para consumir la API al cargar la página
    useEffect(() => {
        const cargarTendencias = async () => {
            try {
                setCargando(true);
                const datos = await obtenerPeliculasTendencia();
                setTendencias(datos);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        cargarTendencias();
    }, []); // [] = solo se ejecuta al montar el componente

    return (
        <div className="home">
            {/* Hero Section */}
            <motion.div
                className="home-hero"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>🎬 Bienvenido a CineVerse</h1>
                <p>
                    Descubre las mejores películas, guarda tus favoritas y comparte tus reseñas con la comunidad.
                </p>
                <Link to="/movies">
                    <button className="btn-primary">
                        🎥 Explorar Películas
                    </button>
                </Link>
            </motion.div>

            {/* Sección Trending */}
            <section className="home-section">
                <div className="home-section-header">
                    <h2>🔥 Tendencia esta semana</h2>
                    <Link to="/movies">Ver todas →</Link>
                </div>

                {/* Mensajes de carga y error */}
                {cargando && <LoadingSpinner mensaje="Cargando tendencias..." />}

                {error && (
                    <div className="error-container">
                        <p>❌ {error}</p>
                    </div>
                )}

                {/* Grid de películas */}
                {!cargando && !error && (
                    <motion.div
                        className="movies-grid"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        {tendencias.slice(0, 8).map((pelicula) => (
                            <MovieCard key={pelicula.id} pelicula={pelicula} />
                        ))}
                    </motion.div>
                )}
            </section>
        </div>
    );
};

export default Home;
