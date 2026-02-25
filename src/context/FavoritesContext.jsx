import { createContext, useContext, useState, useEffect } from 'react';

// Crear el contexto
const ContextoFavoritos = createContext();

// Hook personalizado para usar favoritos fácilmente
export const usarFavoritos = () => {
    const contexto = useContext(ContextoFavoritos);
    if (!contexto) throw new Error('usarFavoritos debe usarse dentro de ProveedorFavoritos');
    return contexto;
};

// Proveedor de favoritos
export const ProveedorFavoritos = ({ children }) => {
    const [favoritos, setFavoritos] = useState(() => {
        // Recuperar favoritos guardados en localStorage
        const guardado = localStorage.getItem('cineverse-favorites');
        return guardado ? JSON.parse(guardado) : [];
    });

    // Guardar en localStorage cada vez que cambien los favoritos
    useEffect(() => {
        localStorage.setItem('cineverse-favorites', JSON.stringify(favoritos));
    }, [favoritos]);

    // Añadir a favoritos
    const agregarFavorito = (pelicula) => {
        setFavoritos(anterior => {
            if (anterior.find(fav => fav.id === pelicula.id)) return anterior;
            return [...anterior, pelicula];
        });
    };

    // Quitar de favoritos
    const eliminarFavorito = (idPelicula) => {
        setFavoritos(anterior => anterior.filter(fav => fav.id !== idPelicula));
    };

    // Comprobar si una película es favorita
    const esFavorito = (idPelicula) => {
        return favoritos.some(fav => fav.id === idPelicula);
    };

    return (
        <ContextoFavoritos.Provider value={{ favoritos, agregarFavorito, eliminarFavorito, esFavorito }}>
            {children}
        </ContextoFavoritos.Provider>
    );
};
