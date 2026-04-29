import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, Search, User } from 'lucide-react';
import { setSearchQuery } from '../features/restaurants/restaurantSlice';

const Navbar = ({ onCartClick }) => {
  const dispatch = useDispatch();
  const { totalQuantity } = useSelector((state) => state.cart);
  const { searchQuery } = useSelector((state) => state.restaurants);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-primary p-2 rounded-lg text-white">
            <ShoppingCart size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-black text-primary tracking-tighter">Hims'Food</span>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search for restaurants, cuisines..."
              className="w-full bg-gray-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
            <User size={20} />
            <span className="font-medium text-sm">Sign In</span>
          </div>
          
          <div onClick={onCartClick} className="relative cursor-pointer group">
            <div className="bg-gray-100 p-2.5 rounded-full group-hover:bg-primary/10 transition-colors">
              <ShoppingCart size={22} className="text-gray-700 group-hover:text-primary transition-colors" />
            </div>
            {totalQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-bounce">
                {totalQuantity}
              </span>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
