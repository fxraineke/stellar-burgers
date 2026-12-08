import { getFeedsApi, getOrdersApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '../store';
import type { TOrder } from '@utils-types';

type TFeedState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  isLoading: boolean;
  error: string | null;
};

type TUserOrdersState = {
  orders: TOrder[];
  isLoading: boolean;
  error: string | null;
};

const initialFeedState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: null,
};

const initialUserOrdersState: TUserOrdersState = {
  orders: [],
  isLoading: false,
  error: null,
};

export const getFeeds = createAsyncThunk('feed/getFeeds', getFeedsApi);
export const getUserOrders = createAsyncThunk('userOrders/getAll', getOrdersApi);

const feedSlice = createSlice({
  name: 'feed',
  initialState: initialFeedState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFeeds.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getFeeds.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(getFeeds.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Не удалось загрузить ленту';
      });
  },
});

const userOrdersSlice = createSlice({
  name: 'userOrders',
  initialState: initialUserOrdersState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUserOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getUserOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload;
      })
      .addCase(getUserOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Не удалось загрузить заказы';
      });
  },
});

export const feedReducer = feedSlice.reducer;
export const userOrdersReducer = userOrdersSlice.reducer;

export const selectFeed = (state: RootState): TFeedState => state.feed;
export const selectFeedOrders = (state: RootState): TOrder[] => state.feed.orders;
export const selectUserOrders = (state: RootState): TOrder[] => state.userOrders.orders;
export const selectUserOrdersIsLoading = (state: RootState): boolean =>
  state.userOrders.isLoading;
export const selectUserOrdersError = (state: RootState): string | null =>
  state.userOrders.error;
