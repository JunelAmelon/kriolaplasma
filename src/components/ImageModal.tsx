import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  title: string;
}

const ImageModal = ({ isOpen, onClose, image, title }: ImageModalProps) => {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <div className="relative w-full h-full max-w-4xl max-h-[90vh] flex items-center justify-center">
            {/* Close button */}
            <button
            aria-label='bouton'
              onClick={onClose}
              className="absolute top-4 right-4 z-20 text-white hover:text-gray-300 transition-colors bg-black/50 rounded-full p-2"
            >
              <X size={24} />
            </button>

            {/* Zoom toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(!isZoomed);
              }}
              className="absolute top-4 right-16 z-20 text-white hover:text-gray-300 transition-colors bg-black/50 rounded-full p-2"
            >
              {isZoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="relative bg-white rounded-xl overflow-hidden shadow-2xl max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                animate={{ scale: isZoomed ? 1.5 : 1 }}
                transition={{ type: "spring", bounce: 0.2 }}
                className="flex flex-col"
              >
                <div className="overflow-auto">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-auto object-contain max-h-[70vh] md:max-h-[80vh]"
                  />
                </div>
                <div className="p-4 bg-white">
                  <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageModal;