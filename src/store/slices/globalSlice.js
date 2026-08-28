import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchGlobalData = createAsyncThunk(
  'global/fetchGlobalData',
  async () => {
    const [settingsData, menusData] = await Promise.all([
      fetch(import.meta.env.VITE_API_BASE_URL + '/settings').then(r => r.json()),
      fetch(import.meta.env.VITE_API_BASE_URL + '/menus').then(r => r.json())
    ]);
    return { 
      settings: settingsData, 
      menus: Array.isArray(menusData) ? menusData : [] 
    };
  }
);

const globalSlice = createSlice({
  name: 'global',
  initialState: {
    settings: {},
    menus: [],
    loading: true,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGlobalData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGlobalData.fulfilled, (state, action) => {
        state.settings = action.payload.settings;
        state.menus = action.payload.menus;
        state.loading = false;
      })
      .addCase(fetchGlobalData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default globalSlice.reducer;
