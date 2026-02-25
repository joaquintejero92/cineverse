import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { obtenerPeliculasPopulares, buscarPeliculas, obtenerGeneros, obtenerPeliculasPorGenero } from '../services/api';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/Movies.css';

const Movies = () => {
    // useState - Lista de películas
    const [peliculas, setPeliculas] = useState([]);
    // useState - Estado de carga
    const [cargando, setCargando] = useState(true);
    // useState - Errores
    const [error, setError] = useState(null);
    // useState - Búsqueda
    const [busqueda, setBusqueda] = useState('');
    // useState - Géneros disponibles
    const [generos, setGeneros] = useState([]);
    // useState - Género seleccionado
    const [generoSeleccionado, setGeneroSeleccionado] = useState('');
    // useState - Ordenación
    const [ordenarPor, setOrdenarPor] = useState('default');
    // useState - Paginación
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);

    // useEffect - Cargar géneros al montar
    useEffect(() => {
        const cargarGeneros = async () => {
            try {
                const datos = await obtenerGeneros();
                setGeneros(datos);
            } catch (err) {
                console.error('Error cargando géneros:', err);
            }
        };
        cargarGeneros();
    }, []);

    // useEffect - Cargar películas cuando cambie búsqueda, género o página
    useEffect(() => {
        const cargarPeliculas = async () => {
            try {
                setCargando(true);
                setError(null);
                let datos;

                if (busqueda.trim()) {
                    // Buscar películas
                    datos = await buscarPeliculas(busqueda, pagina);
                } else if (generoSeleccionado) {
                    // Filtrar por género
                    datos = await obtenerPeliculasPorGenero(generoSeleccionado, pagina);
                } else {
                    // Películas populares
                    datos = await obtenerPeliculasPopulares(pagina);
                }

                setPeliculas(datos.results || []);
                setTotalPaginas(Math.min(datos.total_pages || 1, 20));
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        // Debounce para la búsqueda (esperar 500ms)
        const temporizador = setTimeout(cargarPeliculas, 500);
        return () => clearTimeout(temporizador);
    }, [busqueda, generoSeleccionado, pagina]);

    // Ordenar películas localmente
    const peliculasOrdenadas = [...peliculas].sort((a, b) => {
        switch (ordenarPor) {
            case 'rating-desc':
                return b.vote_average - a.vote_average;
            case 'rating-asc':
                return a.vote_average - b.vote_average;
            case 'date-desc':
                return new Date(b.release_date) - new Date(a.release_date);
            case 'date-asc':
                return new Date(a.release_date) - new Date(b.release_date);
            case 'title-asc':
                return a.title.localeCompare(b.title);
            default:
                return 0;
        }
    });

    // onChange - Búsqueda
    const manejarBusqueda = (e) => {
        setBusqueda(e.target.value);
        setPagina(1); // Resetear página al buscar
    };

    // onChange - Filtro de género
    const manejarCambioGenero = (e) => {
        setGeneroSeleccionado(e.target.value);
        setBusqueda(''); // Limpiar búsqueda al filtrar
        setPagina(1);
    };

    // onChange - Ordenación
    const manejarCambioOrden = (e) => {
        setOrdenarPor(e.target.value);
    };

    return (
        <div className="movies-page">
            <h1 className="section-title">🎥 Películas</h1>

            {/* Barra de herramientas: búsqueda + filtros + ordenación */}
            <div className="movies-toolbar">
                {/* Búsqueda - onChange */}
                <div className="search-input-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Buscar películas..."
                        value={busqueda}
                        onChange={manejarBusqueda}
                    />
                </div>

                {/* Filtro por género - onChange */}
                <select
                    className="filter-select"
                    value={generoSeleccionado}
                    onChange={manejarCambioGenero}
                >
                    <option value="">Todos los géneros</option>
                    {generos.map((genero) => (
                        <option key={genero.id} value={genero.id}>
                            {genero.name}
                        </option>
                    ))}
                </select>

                {/* Ordenación - onChange */}
                <select
                    className="sort-select"
                    value={ordenarPor}
                    onChange={manejarCambioOrden}
                >
                    <option value="default">Ordenar por...</option>
                    <option value="rating-desc">⭐ Mejor valoradas</option>
                    <option value="rating-asc">⭐ Peor valoradas</option>
                    <option value="date-desc">📅 Más recientes</option>
                    <option value="date-asc">📅 Más antiguas</option>
                    <option value="title-asc">🔤 A-Z</option>
                </select>
            </div>

            {/* Info de resultados */}
            <p className="movies-results-info">
                {busqueda
                    ? `Resultados para "${busqueda}"`
                    : generoSeleccionado
                        ? `Filtrado por género`
                        : 'Películas populares'}
                {' · Página '}{pagina} de {totalPaginas}
            </p>

            {/* Loading */}
            {cargando && <LoadingSpinner mensaje="Buscando películas..." />}

            {/* Error */}
            {error && (
                <div className="error-container">
                    <p>❌ {error}</p>
                    <button className="btn-primary" onClick={() => setPagina(1)}>
                        Reintentar
                    </button>
                </div>
            )}

            {/* Grid de películas */}
            {!cargando && !error && (
                <>
                    {peliculasOrdenadas.length > 0 ? (
                        <motion.div
                            className="movies-grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            {peliculasOrdenadas.map((pelicula) => (
                                <MovieCard key={pelicula.id} pelicula={pelicula} />
                            ))}
                        </motion.div>
                    ) : (
                        <div className="empty-container">
                            <p>😕 No se encontraron películas</p>
                        </div>
                    )}

                    {/* Paginación - onClick */}
                    <div className="pagination">
                        <button
                            className="btn-secondary"
                            onClick={() => setPagina(anterior => Math.max(anterior - 1, 1))}
                            disabled={pagina === 1}
                        >
                            ← Anterior
                        </button>
                        <span className="page-info">Página {pagina} de {totalPaginas}</span>
                        <button
                            className="btn-primary"
                            onClick={() => setPagina(anterior => Math.min(anterior + 1, totalPaginas))}
                            disabled={pagina === totalPaginas}
                        >
                            Siguiente →
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Movies;
