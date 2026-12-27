import { describe, expect, test } from '@jest/globals';

import { fetchIngredients, ingredientsSlice } from './ingredients-slice';

import type { TIngredient } from '@utils-types';

const ingredient: TIngredient = {
  _id: '643d69a5c3f7b9001cfa093c',
  name: 'Краторная булка N-200i',
  type: 'bun',
  proteins: 80,
  fat: 24,
  carbohydrates: 53,
  calories: 420,
  price: 1255,
  image: 'https://code.s3.yandex.net/react/code/bun-02.png',
  image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
};

const initialState = {
  ingredients: [],
  isLoading: false,
  error: null,
};

describe('ingredientsSlice.reducer', () => {
  test('возвращает начальное состояние для UNKNOWN', () => {
    const newState = ingredientsSlice.reducer(undefined, { type: 'UNKNOWN' });

    expect(newState).toEqual(initialState);
  });

  test('загружает ингредиенты и сбрасывает ошибку', () => {
    const state = { ...initialState, ingredients: [ingredient], error: 'Ошибка' };
    const newState = ingredientsSlice.reducer(
      state,
      fetchIngredients.pending('1', undefined)
    );

    expect(newState).toEqual({ ...state, isLoading: true, error: null });
  });

  test('сохраняет ингредиенты после загрузки', () => {
    const state = { ...initialState, isLoading: true };
    const newState = ingredientsSlice.reducer(
      state,
      fetchIngredients.fulfilled([ingredient], '1', undefined)
    );

    expect(newState).toEqual({ ...state, ingredients: [ingredient], isLoading: false });
  });

  test('сохраняет ошибку и останавливает загрузку', () => {
    const state = { ...initialState, isLoading: true };
    const newState = ingredientsSlice.reducer(
      state,
      fetchIngredients.rejected(new Error('Ошибка загрузки'), '1', undefined)
    );

    expect(newState).toEqual({ ...state, isLoading: false, error: 'Ошибка загрузки' });
  });
});
