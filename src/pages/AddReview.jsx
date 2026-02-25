import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { enviarResena, obtenerResenas } from '../services/api';
import '../styles/AddReview.css';

const AddReview = () => {
    // React Hook Form - Gestión del formulario
    const {
        register,       // Registra los inputs en el formulario
        handleSubmit,   // Maneja el envío del formulario
        formState: { errors, isSubmitting }, // Errores de validación y estado de envío
        reset,          // Resetea el formulario
        setValue,       // Establece un valor manualmente
        watch,          // Observa el valor de un campo
    } = useForm({
        defaultValues: {
            movieTitle: '',
            author: '',
            rating: 0,
            comment: '',
        },
    });

    // watch - Observar el valor de rating para las estrellas
    const ratingActual = watch('rating');

    // useState - Lista de reseñas existentes
    const [resenas, setResenas] = useState([]);
    // useState - Carga de reseñas
    const [cargandoResenas, setCargandoResenas] = useState(true);

    // useEffect - Cargar reseñas al montar el componente
    const cargarResenas = async () => {
        try {
            setCargandoResenas(true);
            const datos = await obtenerResenas();
            setResenas(datos);
        } catch (err) {
            console.error('Error al cargar reseñas:', err);
        } finally {
            setCargandoResenas(false);
        }
    };

    useEffect(() => {
        cargarResenas();
    }, []);

    // onClick - Seleccionar estrellas (usa setValue de React Hook Form)
    const manejarValoracion = (valoracion) => {
        setValue('rating', valoracion, { shouldValidate: true });
    };

    // onSubmit - Enviar formulario con POST (manejado por React Hook Form)
    const manejarEnvio = async (datos) => {
        // datos ya viene validado por React Hook Form
        try {
            // POST a json-server
            await enviarResena({
                ...datos,
                rating: Number(datos.rating),
                date: new Date().toISOString(),
            });

            toast.success('✅ ¡Reseña enviada correctamente!');

            // Limpiar formulario con reset de React Hook Form
            reset();

            // Recargar reseñas para mostrar la nueva
            cargarResenas();
        } catch (err) {
            toast.error('❌ Error al enviar la reseña. ¿Está json-server activo?');
        }
    };

    return (
        <motion.div
            className="review-form-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <h1 className="section-title">✍️ Escribir Reseña</h1>

            {/* onSubmit - handleSubmit de React Hook Form valida antes de enviar */}
            <form className="review-form" onSubmit={handleSubmit(manejarEnvio)}>
                {/* Campo: Título de la película */}
                <div className="form-group">
                    <label htmlFor="movieTitle">🎬 Título de la película</label>
                    <input
                        type="text"
                        id="movieTitle"
                        placeholder="Ej: Inception, Avatar..."
                        {...register('movieTitle', {
                            required: 'El título es obligatorio',
                        })}
                    />
                    {errors.movieTitle && <p className="form-error">{errors.movieTitle.message}</p>}
                </div>

                {/* Campo: Nombre del autor */}
                <div className="form-group">
                    <label htmlFor="author">👤 Tu nombre</label>
                    <input
                        type="text"
                        id="author"
                        placeholder="Tu nombre..."
                        {...register('author', {
                            required: 'Tu nombre es obligatorio',
                        })}
                    />
                    {errors.author && <p className="form-error">{errors.author.message}</p>}
                </div>

                {/* Campo: Valoración con estrellas - onClick + register oculto */}
                <div className="form-group">
                    <label>⭐ Valoración</label>
                    {/* Input oculto registrado en React Hook Form */}
                    <input
                        type="hidden"
                        {...register('rating', {
                            validate: (value) => Number(value) > 0 || 'Selecciona una valoración',
                        })}
                    />
                    <div className="rating-input">
                        {[1, 2, 3, 4, 5].map((estrella) => (
                            <button
                                key={estrella}
                                type="button"
                                className="rating-star"
                                onClick={() => manejarValoracion(estrella)}
                            >
                                {estrella <= ratingActual ? '⭐' : '☆'}
                            </button>
                        ))}
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            {ratingActual > 0 ? `${ratingActual}/5` : ''}
                        </span>
                    </div>
                    {errors.rating && <p className="form-error">{errors.rating.message}</p>}
                </div>

                {/* Campo: Comentario */}
                <div className="form-group">
                    <label htmlFor="comment">💬 Tu reseña</label>
                    <textarea
                        id="comment"
                        placeholder="Escribe tu opinión sobre la película..."
                        {...register('comment', {
                            required: 'El comentario es obligatorio',
                            minLength: {
                                value: 10,
                                message: 'Mínimo 10 caracteres',
                            },
                        })}
                    />
                    {errors.comment && <p className="form-error">{errors.comment.message}</p>}
                </div>

                {/* Botón de envío */}
                <button
                    type="submit"
                    className="btn-primary submit-btn"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? '⏳ Enviando...' : '📤 Enviar Reseña'}
                </button>
            </form>

            {/* Sección: Reseñas existentes (GET) */}
            <div className="reviews-section">
                <h2 className="section-title">📋 Reseñas de la comunidad</h2>

                {cargandoResenas && <p className="reviews-loading">Cargando reseñas...</p>}

                {!cargandoResenas && resenas.length === 0 && (
                    <p className="reviews-empty">Aún no hay reseñas. ¡Sé el primero en escribir una!</p>
                )}

                {!cargandoResenas && resenas.length > 0 && (
                    <div className="reviews-list">
                        {resenas.map((resena) => (
                            <motion.div
                                key={resena.id}
                                className="review-card"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className="review-card-header">
                                    <h3 className="review-movie-title">🎬 {resena.movieTitle}</h3>
                                    <span className="review-rating">
                                        {'⭐'.repeat(resena.rating)}{'☆'.repeat(5 - resena.rating)}
                                    </span>
                                </div>
                                <p className="review-comment">{resena.comment}</p>
                                <div className="review-card-footer">
                                    <span className="review-author">👤 {resena.author}</span>
                                    <span className="review-date">
                                        📅 {new Date(resena.date).toLocaleDateString('es-ES')}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default AddReview;
