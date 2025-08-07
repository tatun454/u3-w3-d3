import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    companies: [],
  },
  reducers: {
    addToFavorites: (state, action) => {
      const companyName = action.payload;
      if (!state.companies.includes(companyName)) {
        state.companies.push(companyName);
      }
    },
    removeFromFavorites: (state, action) => {
      const companyName = action.payload;
      state.companies = state.companies.filter(
        (company) => company !== companyName
      );
    },
  },
});

export const { addToFavorites, removeFromFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
