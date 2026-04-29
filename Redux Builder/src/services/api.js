import axios from 'axios';

// Mock data to simulate API response
const mockRestaurants = [
  {
    id: 1,
    name: "Burger King",
    cuisine: "Fast Food, Burgers",
    rating: 4.2,
    price: 250,
    deliveryTime: "25-30 min",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80",
    lat: 12.9716,
    lng: 77.5946
  },
  {
    id: 2,
    name: "Pizza Hut",
    cuisine: "Italian, Pizza",
    rating: 4.5,
    price: 400,
    deliveryTime: "30-35 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80",
    lat: 12.9352,
    lng: 77.6245
  },
  {
    id: 3,
    name: "Subway",
    cuisine: "Healthy, Salads",
    rating: 4.0,
    price: 200,
    deliveryTime: "20-25 min",
    image: "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=500&q=80",
    lat: 12.9719,
    lng: 77.6412
  },
  {
    id: 4,
    name: "KFC",
    cuisine: "Chicken, American",
    rating: 4.1,
    price: 350,
    deliveryTime: "35-40 min",
    image: "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=500&q=80",
    lat: 12.9279,
    lng: 77.6271
  }
];

export const fetchRestaurantsAPI = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data: mockRestaurants }), 1000);
  });
};

export default axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // Placeholder base url
});
