import React from 'react';
import { useSelector } from 'react-redux';
import RestaurantCard from './RestaurantCard';

const RestaurantList = () => {
  const { items, status, error, searchQuery } = useSelector((state) => state.restaurants);

  const filteredRestaurants = items.filter((res) =>
    res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (status === 'loading') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-80 bg-gray-100 animate-pulse rounded-2xl"></div>
        ))}
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="text-center py-10">
        <p className="text-red-500 font-medium font-impact text-xl">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">
          {searchQuery ? `Results for "${searchQuery}"` : 'Top Restaurants Near You'}
        </h2>
        <span className="bg-gray-100 text-gray-500 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          {filteredRestaurants.length} active
        </span>
      </div>

      {filteredRestaurants.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <p className="text-gray-400 font-medium">No restaurants found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantList;
