// ========================================
// CINEVERSE - Servicio API de TMDB
// ========================================

const CLAVE_API = 'bcbf783d3d7a6a0018707e3f7532255a';
const URL_BASE = 'https://api.themoviedb.org/3';
const URL_BASE_IMAGEN = 'https://image.tmdb.org/t/p';

// URLs de imágenes
export const obtenerUrlImagen = (ruta, tamano = 'w500') => {
  if (!ruta) return 'https://via.placeholder.com/500x750?text=Sin+Imagen';
  return `${URL_BASE_IMAGEN}/${tamano}${ruta}`;
};

// Obtener películas en tendencia
export const obtenerPeliculasTendencia = async () => {
  const respuesta = await fetch(
    `${URL_BASE}/trending/movie/week?api_key=${CLAVE_API}&language=es-ES`
  );
  if (!respuesta.ok) throw new Error('Error al cargar películas en tendencia');
  const datos = await respuesta.json();
  return datos.results;
};

// Buscar películas
export const buscarPeliculas = async (consulta, pagina = 1) => {
  const respuesta = await fetch(
    `${URL_BASE}/search/movie?api_key=${CLAVE_API}&language=es-ES&query=${encodeURIComponent(consulta)}&page=${pagina}`
  );
  if (!respuesta.ok) throw new Error('Error al buscar películas');
  const datos = await respuesta.json();
  return datos;
};

// Obtener películas populares
export const obtenerPeliculasPopulares = async (pagina = 1) => {
  const respuesta = await fetch(
    `${URL_BASE}/movie/popular?api_key=${CLAVE_API}&language=es-ES&page=${pagina}`
  );
  if (!respuesta.ok) throw new Error('Error al cargar películas populares');
  const datos = await respuesta.json();
  return datos;
};

// Obtener películas mejor valoradas
export const obtenerPeliculasMejorValoradas = async (pagina = 1) => {
  const respuesta = await fetch(
    `${URL_BASE}/movie/top_rated?api_key=${CLAVE_API}&language=es-ES&page=${pagina}`
  );
  if (!respuesta.ok) throw new Error('Error al cargar películas mejor valoradas');
  const datos = await respuesta.json();
  return datos;
};

// Obtener detalle de una película
export const obtenerDetallePelicula = async (idPelicula) => {
  const respuesta = await fetch(
    `${URL_BASE}/movie/${idPelicula}?api_key=${CLAVE_API}&language=es-ES&append_to_response=credits,videos`
  );
  if (!respuesta.ok) throw new Error('Error al cargar detalle de la película');
  const datos = await respuesta.json();
  return datos;
};

// Obtener géneros
export const obtenerGeneros = async () => {
  const respuesta = await fetch(
    `${URL_BASE}/genre/movie/list?api_key=${CLAVE_API}&language=es-ES`
  );
  if (!respuesta.ok) throw new Error('Error al cargar géneros');
  const datos = await respuesta.json();
  return datos.genres;
};

// Obtener películas por género
export const obtenerPeliculasPorGenero = async (idGenero, pagina = 1) => {
  const respuesta = await fetch(
    `${URL_BASE}/discover/movie?api_key=${CLAVE_API}&language=es-ES&with_genres=${idGenero}&page=${pagina}&sort_by=popularity.desc`
  );
  if (!respuesta.ok) throw new Error('Error al cargar películas por género');
  const datos = await respuesta.json();
  return datos;
};

// ========================================
// JSON-SERVER - Para POST de reseñas
// ========================================
const URL_JSON_SERVER = 'http://localhost:3001';

// Enviar una reseña (POST)
export const enviarResena = async (resena) => {
  const respuesta = await fetch(`${URL_JSON_SERVER}/reviews`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(resena),
  });
  if (!respuesta.ok) throw new Error('Error al enviar la reseña');
  const datos = await respuesta.json();
  return datos;
};

// Obtener reseñas (GET)
export const obtenerResenas = async () => {
  const respuesta = await fetch(`${URL_JSON_SERVER}/reviews`);
  if (!respuesta.ok) throw new Error('Error al cargar reseñas');
  const datos = await respuesta.json();
  return datos;
};