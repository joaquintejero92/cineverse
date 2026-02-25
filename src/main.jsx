import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ProveedorTema } from './context/ThemeContext';
import { ProveedorFavoritos } from './context/FavoritesContext';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ProveedorTema>
      <ProveedorFavoritos>
        <App />
      </ProveedorFavoritos>
    </ProveedorTema>
  </React.StrictMode>
);
