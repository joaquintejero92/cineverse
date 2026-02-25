import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
    const tecnologias = [
        'React', 'Vite', 'React Router', 'Context API',
        'Framer Motion', 'React Toastify', 'React Hook Form', 'TMDB API', 'JSON Server', 'CSS3'
    ];

    return (
        <motion.div
            className="about-page"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <h1 className="section-title">ℹ️ Sobre CineVerse</h1>

            <div className="about-card">
                <h2>🎬 ¿Qué es CineVerse?</h2>
                <p>
                    CineVerse es una aplicación web desarrollada con React que permite explorar
                    películas, guardarlas en favoritos y escribir reseñas. Utiliza la API de
                    TheMovieDB para obtener información actualizada sobre las películas más
                    populares y en tendencia.
                </p>
            </div>

            <div className="about-card">
                <h2>🚀 Funcionalidades</h2>
                <p>✅ Explorar películas en tendencia y populares</p>
                <p>✅ Búsqueda en tiempo real</p>
                <p>✅ Filtros por género y ordenación</p>
                <p>✅ Vista detalle con reparto</p>
                <p>✅ Sistema de favoritos persistente</p>
                <p>✅ Formulario de reseñas (POST)</p>
                <p>✅ Tema claro/oscuro</p>
                <p>✅ Diseño responsive</p>
                <p>✅ Animaciones y transiciones</p>
            </div>

            <div className="about-card">
                <h2>🛠️ Tecnologías</h2>
                <div className="tech-list">
                    {tecnologias.map((tec) => (
                        <span key={tec} className="tech-item">{tec}</span>
                    ))}
                </div>
            </div>

            <div className="about-card">
                <h2>👨‍💻 Joaquín Tejero Cañero</h2>
                <p>Proyecto final del módulo de Programación del lado del Cliente.</p>
                <p>Ciclo Superior DAW · Curso 2025/2026</p>
            </div>
        </motion.div>
    );
};

export default About;
