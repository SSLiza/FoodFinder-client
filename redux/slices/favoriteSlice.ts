import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FavoriteState {
  favoriteRestaurantIds: string[];
  favoriteFoodIds: string[];
}

const getInitialFavorites = (): FavoriteState => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return { favoriteRestaurantIds: [], favoriteFoodIds: [] };
      }
    }
  }
  return { favoriteRestaurantIds: [], favoriteFoodIds: [] };
};

const initialState: FavoriteState = getInitialFavorites();

export const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavoriteRestaurant: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.favoriteRestaurantIds.includes(id)) {
        state.favoriteRestaurantIds = state.favoriteRestaurantIds.filter(
          (item) => item !== id
        );
      } else {
        state.favoriteRestaurantIds.push(id);
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("favorites", JSON.stringify(state));
      }
    },
    toggleFavoriteFood: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.favoriteFoodIds.includes(id)) {
        state.favoriteFoodIds = state.favoriteFoodIds.filter(
          (item) => item !== id
        );
      } else {
        state.favoriteFoodIds.push(id);
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("favorites", JSON.stringify(state));
      }
    },
    setFavorites: (
      state,
      action: PayloadAction<{
        favoriteRestaurantIds: string[];
        favoriteFoodIds: string[];
      }>
    ) => {
      state.favoriteRestaurantIds = action.payload.favoriteRestaurantIds;
      state.favoriteFoodIds = action.payload.favoriteFoodIds;
      if (typeof window !== "undefined") {
        localStorage.setItem("favorites", JSON.stringify(state));
      }
    },
  },
});

export const {
  toggleFavoriteRestaurant,
  toggleFavoriteFood,
  setFavorites,
} = favoriteSlice.actions;

export default favoriteSlice.reducer;
