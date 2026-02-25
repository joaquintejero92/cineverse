import { createContext, useContext, useState, useEffect } from 'react';

// Crear el contexto
const ContextoTema = createContext();

// Hook personalizado para usar el tema fácilmente
export const usarTema = () => {
    const contexto = useContext(ContextoTema);
    if (!contexto) throw new Error('usarTema debe usarse dentro de ProveedorTema');
    return contexto;
};

// Proveedor del tema
export const ProveedorTema = ({ children }) => {
    const [tema, setTema] = useState(() => {
        // Recuperar tema guardado en localStorage
        const guardado = localStorage.getItem('cineverse-theme');
        return guardado || 'dark';
    });

    // Aplicar el tema al documento HTML
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', tema);
        localStorage.setItem('cineverse-theme', tema);
    }, [tema]);

    // Función para cambiar tema
    const cambiarTema = () => {
        setTema(anterior => (anterior === 'dark' ? 'light' : 'dark'));
    };

    return (
        <ContextoTema.Provider value={{ tema, cambiarTema }}>
            {children}
        </ContextoTema.Provider>
    );
};
