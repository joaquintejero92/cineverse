import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { usarFavoritos } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';
import Modal from '../components/Modal';
import '../styles/Favorites.css';

const Favorites = () => {
    const { favoritos, eliminarFavorito } = usarFavoritos();
    // useState - Modal de confirmación
    const [mostrarModal, setMostrarModal] = useState(false);

    // onClick - Limpiar todos los favoritos
    const manejarLimpiarTodo = () => {
        setMostrarModal(true); // Abrir modal
    };

    // onClick - Confirmar limpieza
    const confirmarLimpiarTodo = () => {
        favoritos.forEach(fav => eliminarFavorito(fav.id));
        setMostrarModal(false);
        toast.info('🗑️ Todos los favoritos eliminados');
    };

    return (
        <div className="favorites-page">
            <div className="favorites-header">
                <h1 className="section-title">❤️ Mis Favoritos</h1>
                {favoritos.length > 0 && (
                    <div>
                        <span className="favorites-count">
                            {favoritos.length} película{favoritos.length !== 1 ? 's' : ''}
                        </span>
                        <button className="clear-all-btn" onClick={manejarLimpiarTodo}>
                            🗑️ Limpiar todo
                        </button>
                    </div>
                )}
            </div>

            {/* Lista de favoritos */}
            {favoritos.length > 0 ? (
                <motion.div
                    className="movies-grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <AnimatePresence>
                        {favoritos.map((pelicula) => (
                            <MovieCard key={pelicula.id} pelicula={pelicula} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            ) : (
                <div className="favorites-empty">
                    <h2>😕 No tienes favoritos aún</h2>
                    <p>Explora películas y añádelas a tu lista de favoritos</p>
                    <Link to="/movies">
                        <button className="btn-primary">🎥 Explorar Películas</button>
                    </Link>
                </div>
            )}

            {/* Modal de confirmación */}
            <Modal
                estaAbierto={mostrarModal}
                alCerrar={() => setMostrarModal(false)}
                alConfirmar={confirmarLimpiarTodo}
                titulo="¿Eliminar todos los favoritos?"
                mensaje="Esta acción no se puede deshacer. ¿Estás seguro?"
            />
        </div>
    );
};

export default Favorites;
