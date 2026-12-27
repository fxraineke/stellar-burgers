import { describe, expect, test } from '@jest/globals';
import { orderBurger } from '@slices/order/order-slice';

import {
  addIngredient,
  clearConstructor,
  constructorSlice,
  moveIngredient,
  removeIngredient,
} from './constructor-slice';

import type { TConstructorIngredient, TIngredient, TOrder } from '@utils-types';

const mockBun: TIngredient = {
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

const mockFilling: TIngredient = {
  _id: '643d69a5c3f7b9001cfa0941',
  name: 'Биокотлета из марсианской Магнолии',
  type: 'main',
  proteins: 420,
  fat: 142,
  carbohydrates: 242,
  calories: 4242,
  price: 424,
  image: 'https://code.s3.yandex.net/react/code/meat-01.png',
  image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
};

const mockSauce: TIngredient = {
  _id: '643d69a5c3f7b9001cfa0942',
  name: 'Соус Spicy-X',
  type: 'sauce',
  proteins: 30,
  fat: 20,
  carbohydrates: 40,
  calories: 30,
  price: 90,
  image: 'https://code.s3.yandex.net/react/code/sauce-02.png',
  image_large: 'https://code.s3.yandex.net/react/code/sauce-02-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/sauce-02-mobile.png',
};

const bun: TConstructorIngredient = { ...mockBun, id: '1' };
const filling: TConstructorIngredient = { ...mockFilling, id: '2' };
const secondFilling: TConstructorIngredient = { ...mockSauce, id: '3' };

const initialState = {
  bun: null,
  ingredients: [],
};

const filledState = {
  bun,
  ingredients: [filling, secondFilling],
};

const order: TOrder = {
  _id: 'order',
  status: 'done',
  name: 'Тестовый бургер',
  createdAt: '2025-01-01',
  updatedAt: '2025-01-01',
  number: 12345,
  ingredients: ['bun', 'filling', 'sauce', 'bun'],
};

describe('constructorSlice.reducer', () => {
  test('возвращает начальное состояние для UNKNOWN', () => {
    const newState = constructorSlice.reducer(undefined, { type: 'UNKNOWN' });

    expect(newState).toEqual(initialState);
  });

  test('добавляет булку и заменяет предыдущую', () => {
    const action = addIngredient(bun);
    const state = { bun: { ...bun, id: 'old' }, ingredients: [filling] };
    const newState = constructorSlice.reducer(state, action);

    expect(action.payload.id).toBeTruthy();
    expect(newState).toEqual({ ...state, bun: action.payload });
  });

  test('добавляет начинку', () => {
    const action = addIngredient(filling);
    const state = { bun, ingredients: [secondFilling] };
    const newState = constructorSlice.reducer(state, action);

    expect(newState).toEqual({
      ...state,
      ingredients: [secondFilling, action.payload],
    });
  });

  test('удаляет начинку по id', () => {
    const newState = constructorSlice.reducer(filledState, removeIngredient(filling.id));

    expect(newState).toEqual({ ...filledState, ingredients: [secondFilling] });
  });

  test('перемещает начинку вниз', () => {
    const newState = constructorSlice.reducer(
      filledState,
      moveIngredient({ id: filling.id, direction: 1 })
    );

    expect(newState).toEqual({ ...filledState, ingredients: [secondFilling, filling] });
  });

  test('перемещает начинку вверх', () => {
    const newState = constructorSlice.reducer(
      filledState,
      moveIngredient({ id: secondFilling.id, direction: -1 })
    );

    expect(newState).toEqual({ ...filledState, ingredients: [secondFilling, filling] });
  });

  test('не перемещает начинку за границы списка', () => {
    const newState = constructorSlice.reducer(
      filledState,
      moveIngredient({ id: filling.id, direction: -1 })
    );

    expect(newState).toEqual(filledState);
  });

  test('не меняет список при неизвестном id', () => {
    const newState = constructorSlice.reducer(
      filledState,
      moveIngredient({ id: 'unknown', direction: 1 })
    );

    expect(newState).toEqual(filledState);
  });

  test('очищает конструктор', () => {
    const newState = constructorSlice.reducer(filledState, clearConstructor());

    expect(newState).toEqual(initialState);
  });

  test('очищает конструктор после успешного заказа', () => {
    const newState = constructorSlice.reducer(
      filledState,
      orderBurger.fulfilled(order, '1', ['bun', 'filling', 'sauce', 'bun'])
    );

    expect(newState).toEqual(initialState);
  });
});
