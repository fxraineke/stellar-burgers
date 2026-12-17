import { combineReducers } from '@reduxjs/toolkit';

import { constructorSlice } from './slices/constructor/constructor-slice';
import { ingredientsSlice } from './slices/ingredients/ingredients-slice';
import { orderSlice } from './slices/order/order-slice';
import {
  feedSlice,
  orderByNumberSlice,
  userOrdersSlice,
} from './slices/orders/orders-slice';
import { userSlice } from './slices/user/user-slice';

export const rootReducer = combineReducers({
  [ingredientsSlice.name]: ingredientsSlice.reducer,
  [constructorSlice.name]: constructorSlice.reducer,
  [orderSlice.name]: orderSlice.reducer,
  [feedSlice.name]: feedSlice.reducer,
  [userOrdersSlice.name]: userOrdersSlice.reducer,
  [orderByNumberSlice.name]: orderByNumberSlice.reducer,
  [userSlice.name]: userSlice.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
