import { createSlice, nanoid } from '@reduxjs/toolkit';
import { orderBurger } from '@slices/order/order-slice';

import type {
  TConstructorIngredient,
  TConstructorState,
  TIngredient,
} from '@utils-types';

type TMovePayload = { id: string; direction: 1 | -1 };

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
};

export const constructorSlice = createSlice({
  name: 'constructorItems',
  initialState,
  reducers: {
    addIngredient: {
      prepare: (ingredient: TIngredient) => ({
        payload: { ...ingredient, id: nanoid() },
      }),
      reducer: (
        state: TConstructorState,
        action: { payload: TConstructorIngredient }
      ) => {
        if (action.payload.type === 'bun') {
          state.bun = action.payload;
        } else {
          state.ingredients.push(action.payload);
        }
      },
    },
    removeIngredient: (state: TConstructorState, action: { payload: string }) => {
      state.ingredients = state.ingredients.filter(
        (item: TConstructorIngredient) => item.id !== action.payload
      );
    },
    moveIngredient: (state: TConstructorState, action: { payload: TMovePayload }) => {
      const { id, direction } = action.payload;
      const index = state.ingredients.findIndex((item) => item.id === id);
      if (index === -1) return;
      const target = index + direction;
      if (target < 0 || target >= state.ingredients.length) return;
      const [moved] = state.ingredients.splice(index, 1);
      state.ingredients.splice(target, 0, moved);
    },
    clearConstructor: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(orderBurger.fulfilled, () => initialState);
  },
});

export const { addIngredient, removeIngredient, moveIngredient, clearConstructor } =
  constructorSlice.actions;
