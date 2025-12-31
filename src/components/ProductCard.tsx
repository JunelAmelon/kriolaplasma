import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import ImageModal from './ImageModal';

type ProductCardProps = {
  product: {
    id: number;
    name: string;
    price: string;
    rating: number;
    image: string;
    description: string;
  };
  index: number;
  showAddToCart?: boolean;
};

const ProductCard: React.FC<ProductCardProps> = ({ product, index = true }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  const handleImageDoubleClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      
      <motion.div
        key={product.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 + (index as number) * 0.1, duration: 0.6 }}
        className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100"
      >
        <div className="p-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 cursor-pointer"
              onDoubleClick={handleImageDoubleClick}
            />
          </div>
          
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{product.name}</h3>
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{product.description}</p>
            
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">{product.price}</span>
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                </div>
              </div>
              
              <button 
                aria-label='bouton'
                onClick={handleAddToCart}
                className="bg-primary hover:bg-primary-dark text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
              >
                <ShoppingCart size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        image={product.image}
        title={product.name}
      />
    </>
  );
};

export default ProductCard;