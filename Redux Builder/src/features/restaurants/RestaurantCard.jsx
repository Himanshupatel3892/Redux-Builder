import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../cart/cartSlice';
import { Star, Clock, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const RestaurantCard = ({ restaurant }) => {
  const dispatch = useDispatch();

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <span className="font-bold text-sm text-gray-800">{restaurant.rating}</span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-xl text-gray-900 leading-tight">{restaurant.name}</h3>
          <span className="text-secondary font-semibold">₹{restaurant.price}</span>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-1">{restaurant.cuisine}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div className="flex items-center gap-1.5 text-gray-500 text-xs font-medium">
            <Clock size={14} />
            <span>{restaurant.deliveryTime}</span>
          </div>
          
          <button 
            onClick={() => dispatch(addToCart(restaurant))}
            className="bg-primary text-white p-2 rounded-full hover:bg-orange-600 transition-colors shadow-md shadow-orange-200"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default RestaurantCard;
