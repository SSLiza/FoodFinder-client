import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Restaurant } from "@/types";

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface RestaurantState {
  restaurants: Restaurant[];
  currentRestaurant: Restaurant | null;
  meta: PaginationMeta;
  loading: boolean;
  error: string | null;
}

const initialState: RestaurantState = {
  restaurants: [],
  currentRestaurant: null,
  meta: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  },
  loading: false,
  error: null,
};

export const restaurantSlice = createSlice({
  name: "restaurants",
  initialState,
  reducers: {
    setRestaurants: (
      state,
      action: PayloadAction<{ data: Restaurant[]; meta: PaginationMeta }>
    ) => {
      state.restaurants = action.payload.data;
      state.meta = action.payload.meta;
      state.loading = false;
      state.error = null;
    },
    setCurrentRestaurant: (
      state,
      action: PayloadAction<Restaurant | null>
    ) => {
      state.currentRestaurant = action.payload;
      state.loading = false;
    },
    setRestaurantLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setRestaurantError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setRestaurants,
  setCurrentRestaurant,
  setRestaurantLoading,
  setRestaurantError,
} = restaurantSlice.actions;

export default restaurantSlice.reducer;
