import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchRestaurantsAPI } from '../../services/api';

export const getRestaurants = createAsyncThunk(
  'restaurants/getRestaurants',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchRestaurantsAPI();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    searchQuery: '',
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getRestaurants.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getRestaurants.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(getRestaurants.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { setSearchQuery } = restaurantSlice.actions;
export default restaurantSlice.reducer;
