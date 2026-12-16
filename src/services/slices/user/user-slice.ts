import {
  loginUserApi,
  logoutApi,
  registerUserApi,
  updateUserApi,
  getUserApi,
} from '@api';
import { createAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { deleteCookie, getCookie, setCookie } from '@utils/cookie';

import type { TLoginData, TRegisterData } from '@api';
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

const saveTokens = (refreshToken: string, accessToken: string): void => {
  setCookie('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

const clearTokens = (): void => {
  deleteCookie('accessToken');
  localStorage.removeItem('refreshToken');
};

export const authChecked = createAction('user/authChecked');

export const registerUser = createAsyncThunk<TUser, TRegisterData>(
  'user/register',
  async (data) => {
    const response = await registerUserApi(data);
    saveTokens(response.refreshToken, response.accessToken);
    return response.user;
  }
);

export const loginUser = createAsyncThunk<TUser, TLoginData>(
  'user/login',
  async (data) => {
    const response = await loginUserApi(data);
    saveTokens(response.refreshToken, response.accessToken);
    return response.user;
  }
);

export const getUser = createAsyncThunk<TUser | null>('user/get', async () => {
  const response = await getUserApi();
  return response.user;
});

export const checkUserAuth = createAsyncThunk('user/checkAuth', async (_, thunkApi) => {
  if (getCookie('accessToken')) {
    await thunkApi.dispatch(getUser());
  }
  thunkApi.dispatch(authChecked());
});

export const updateUser = createAsyncThunk<TUser, Partial<TRegisterData>>(
  'user/update',
  async (data) => {
    const response = await updateUserApi(data);
    return response.user;
  }
);

export const logoutUser = createAsyncThunk('user/logout', async () => logoutApi());

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(authChecked, (state) => {
        state.isAuthChecked = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.error = action.error.message ?? 'Ошибка регистрации';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.error.message ?? 'Ошибка входа';
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(getUser.rejected, (state, action) => {
        if (action.error.message !== 'Failed to fetch') {
          clearTokens();
        }
        state.user = null;
        state.isAuthChecked = true;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.error = null;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.error = action.error.message ?? 'Не удалось обновить профиль';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        clearTokens();
        state.user = null;
      })
      .addCase(logoutUser.rejected, (state) => {
        clearTokens();
        state.user = null;
      });
  },
});
