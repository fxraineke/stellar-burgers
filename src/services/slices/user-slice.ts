import {
  getUserApi,
  loginUserApi,
  logoutApi,
  registerUserApi,
  updateUserApi,
} from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { deleteCookie, setCookie } from '@utils/cookie';

import type { RootState } from '../store';
import type { TRegisterData, TLoginData } from '@api';
import type { TUser } from '@utils-types';

export type TUserState = {
  user: TUser | null;
  isAuthChecked: boolean;
  error: string | null;
};

const initialState: TUserState = {
  user: null,
  isAuthChecked: false,
  error: null,
};

const saveTokens = (accessToken: string, refreshToken: string): void => {
  setCookie('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

const clearTokens = (): void => {
  deleteCookie('accessToken');
  localStorage.removeItem('refreshToken');
};

export const registerUser = createAsyncThunk('user/register', (data: TRegisterData) =>
  registerUserApi(data)
);

export const loginUser = createAsyncThunk('user/login', (data: TLoginData) =>
  loginUserApi(data)
);

export const getUser = createAsyncThunk('user/get', () => getUserApi());

export const updateUser = createAsyncThunk(
  'user/update',
  (data: Partial<TRegisterData>) => updateUserApi(data)
);

export const logoutUser = createAsyncThunk('user/logout', () => logoutApi());

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.fulfilled, (state, action) => {
        saveTokens(action.payload.accessToken, action.payload.refreshToken);
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.error = action.error.message ?? 'Не удалось зарегистрироваться';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        saveTokens(action.payload.accessToken, action.payload.refreshToken);
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.error.message ?? 'Не удалось войти';
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isAuthChecked = true;
      })
      .addCase(getUser.rejected, (state, action) => {
        if (
          action.error.name !== 'AbortError' &&
          action.error.message !== 'Failed to fetch'
        ) {
          clearTokens();
          state.user = null;
        }
        state.isAuthChecked = true;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.error = action.error.message ?? 'Не удалось обновить данные';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        clearTokens();
        state.user = null;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state) => {
        clearTokens();
        state.user = null;
      });
  },
});

export const userReducer = userSlice.reducer;

export const selectUser = (state: RootState): TUser | null => state.user.user;
export const selectIsAuthChecked = (state: RootState): boolean =>
  state.user.isAuthChecked;
export const selectUserError = (state: RootState): string | null => state.user.error;
