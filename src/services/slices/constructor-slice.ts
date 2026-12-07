import { createSlice, nanoid } from '@reduxjs/toolkit';

import type { RootState } from '../store';
import type {
  TConstructorIngredient,
  TConstructorState,
  TIngredient,
} from '@utils-types';

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
};

export const constructorSlice = createSlice({
  name: 'constructor',
  initialState,
  reducers: {
    addIngredient: {
      reducer: (state, action: { payload: TConstructorIngredient }) => {
        const ingredient = action.payload;
        if (ingredient.type === 'bun') {
          state.bun = ingredient;
        } else {
          state.ingredients.push(ingredient);
        }
      },
      prepare: (ingredient: TIngredient) => ({
        payload: { ...ingredient, id: nanoid() },
      }),
    },
    removeIngredient: (state, action: { payload: string }) => {
      state.ingredients = state.ingredients.filter((item) => item.id !== action.payload);
    },
    moveIngredient: (
      state,
      action: { payload: { id: string; direction: 'up' | 'down' } }
    ) => {
      const { id, direction } = action.payload;
      const index = state.ingredients.findIndex((item) => item.id === id);
      if (index === -1) return;
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= state.ingredients.length) return;
      const [item] = state.ingredients.splice(index, 1);
      state.ingredients.splice(targetIndex, 0, item);
    },
    clearConstructor: () => initialState,
  },
});

export const { addIngredient, removeIngredient, moveIngredient, clearConstructor } =
  constructorSlice.actions;

export const constructorReducer = constructorSlice.reducer;

export const selectConstructorItems = (state: RootState): TConstructorState =>
  state.constructorItems;

export const selectBun = (state: RootState): TConstructorIngredient | null =>
  state.constructorItems.bun;

export const selectConstructorIngredients = (
  state: RootState
): TConstructorIngredient[] => state.constructorItems.ingredients;
