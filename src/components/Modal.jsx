import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Modal.css';

const Modal = ({ estaAbierto, alCerrar, alConfirmar, titulo, mensaje }) => {
  if (!estaAbierto) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        onClick={alCerrar}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="modal-content"
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
        >
          <h3>{titulo}</h3>
          <p>{mensaje}</p>
          <div className="modal-buttons">
            <button className="modal-cancel" onClick={alCerrar}>
              Cancelar
            </button>
            <button className="modal-confirm" onClick={alConfirmar}>
              Confirmar
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Modal;