import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product, ProductState } from '../../types';

const FAVORITES_KEY = 'favorites';

// Async thunk for fetching products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    return data as Product[];
  }
);

// Async thunk for loading favorites
export const loadFavorites = createAsyncThunk(
  'products/loadFavorites',
  async () => {
    const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  }
);

const initialState: ProductState = {
  products: [],
  favorites: [],
  loading: false,
  error: null,
  searchQuery: '',
  selectedCategory: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
    },
    toggleFavorite: (state, action: PayloadAction<number>) => {      
      const productId = action.payload;
      const isFavorite = state.favorites.includes(productId);
      
      let newFavorites: number[];
      if (isFavorite) {
        newFavorites = state.favorites.filter(id => id !== productId);
      } else {
        newFavorites = [...state.favorites, productId];
      }
      
      state.favorites = newFavorites;
      AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products cases
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })
      // Load favorites cases
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.favorites = action.payload;
      });
  },
});

export const { setSearchQuery, setSelectedCategory, toggleFavorite } = productsSlice.actions;
export default productsSlice.reducer;