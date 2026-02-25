import '../styles/LoadingSpinner.css';

const LoadingSpinner = ({ mensaje = 'Cargando...' }) => {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p>{mensaje}</p>
    </div>
  );
};

export default LoadingSpinner;