import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getRestaurants } from './features/restaurants/restaurantSlice';
import Navbar from './components/Navbar';
import Map from './components/Map';
import RestaurantList from './features/restaurants/RestaurantList';
import CartDrawer from './features/cart/CartDrawer';

function App() {
  const dispatch = useDispatch();
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    dispatch(getRestaurants());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Categories Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-secondary">What's on your mind?</h2>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-4 no-scrollbar">
            {['Pizza', 'Burgers', 'North Indian', 'Chinese', 'Healthy', 'Cakes', 'Biryani', 'Rolls'].map((cat) => (
              <div key={cat} className="flex-shrink-0 group cursor-pointer text-center">
                <div className="w-24 h-24 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center mb-2 group-hover:shadow-md group-hover:border-primary transition-all overflow-hidden p-2">
                  <img src={`https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150&h=150&fit=crop&q=80`} alt={cat} className="w-full h-full object-cover rounded-full" />
                </div>
                <span className="text-sm font-bold text-gray-700 group-hover:text-primary transition-colors">{cat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Hero / Map Section */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-secondary tracking-tight">
                Live Restaurant Tracking
              </h2>
              <p className="text-gray-500 mt-1 text-sm font-medium">Find the best spots near you on our interactive map.</p>
            </div>
          </div>
          <div className="h-[400px]">
            <Map />
          </div>
        </section>

        {/* Promo Section */}
        <section className="bg-orange-50 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-orange-100">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-black text-secondary leading-tight">
              Get <span className="text-primary italic">50% OFF</span> on your <br/>first 3 orders!
            </h3>
            <p className="text-gray-600 font-medium">Use code <span className="bg-white px-2 py-1 rounded-lg border border-primary/20 text-primary font-bold">WELCOME50</span></p>
            <button className="btn-primary mt-4">Order Now</button>
          </div>
          <div className="w-64 h-64 md:w-80 md:h-80 bg-white rounded-full p-6 shadow-2xl animate-float">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80" alt="Promo" className="w-full h-full object-cover rounded-full" />
          </div>
        </section>

        {/* Restaurant Listings */}
        <section>
          <RestaurantList />
        </section>
      </main>

      <footer className="bg-secondary text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h4 className="text-2xl font-black text-white">FOODIE</h4>
            <p className="text-gray-400 text-sm leading-relaxed">Delivering happiness to your doorstep, one meal at a time. The best restaurants in your city, just a click away.</p>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-orange-400 uppercase tracking-widest text-xs">For Users</h5>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Order Now</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Search Restaurants</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Offers</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-orange-400 uppercase tracking-widest text-xs">For Partners</h5>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Ride with us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Partner with us</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-orange-400 uppercase tracking-widest text-xs">Connect</h5>
            <div className="flex gap-4">
              {/* Simple Social Icons */}
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-all cursor-pointer">IG</div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-all cursor-pointer">TW</div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-all cursor-pointer">FB</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
          &copy; 2026 FOODIE Built with ❤️
        </div>
      </footer>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      
      {/* Quick Cart Trigger (Floating) */}
      {!isCartOpen && (
        <button 
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 md:hidden bg-primary text-white p-4 rounded-full shadow-2xl z-50 animate-pulse"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default App;
