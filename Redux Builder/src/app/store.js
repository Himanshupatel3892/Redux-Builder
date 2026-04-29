import { configureStore } from '@reduxjs/toolkit';
import restaurantReducer from '../features/restaurants/restaurantSlice';
import cartReducer from '../features/cart/cartSlice';

const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  const state = store.getState();
  localStorage.setItem('cartItems', JSON.stringify(state.cart));
  return result;
};

const rehydrateCart = () => {
  const data = localStorage.getItem('cartItems');
  return data ? JSON.parse(data) : undefined;
};

export const store = configureStore({
  reducer: {
    restaurants: restaurantReducer,
    cart: cartReducer,
  },
  preloadedState: {
    cart: rehydrateCart(),
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware),
});
