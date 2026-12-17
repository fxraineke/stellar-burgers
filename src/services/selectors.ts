import type { RootState } from './rootReducer';
import type { TFeedSliceState } from './slices/orders/orders-slice';
import type { TConstructorState, TIngredient, TOrder, TUser } from '@utils-types';

export const selectIngredients = (state: RootState): TIngredient[] =>
  state.ingredients.ingredients;

export const selectIsIngredientsLoading = (state: RootState): boolean =>
  state.ingredients.isLoading;

export const selectIngredientsError = (state: RootState): string | null =>
  state.ingredients.error;

export const selectConstructorItems = (state: RootState): TConstructorState =>
  state.constructorItems;

export const selectOrderRequest = (state: RootState): boolean =>
  state.order.orderRequest;

export const selectOrderModalData = (state: RootState): TOrder | null =>
  state.order.orderModalData;

export const selectFeed = (state: RootState): TFeedSliceState => state.feed;

export const selectFeedOrders = (state: RootState): TOrder[] => state.feed.orders;

export const selectFeedTotal = (state: RootState): number => state.feed.total;

export const selectFeedTotalToday = (state: RootState): number => state.feed.totalToday;

export const selectFeedIsLoading = (state: RootState): boolean => state.feed.isLoading;

export const selectUserOrders = (state: RootState): TOrder[] => state.userOrders.orders;

export const selectUserOrdersIsLoading = (state: RootState): boolean =>
  state.userOrders.isLoading;

export const selectCurrentOrder = (state: RootState): TOrder | null =>
  state.orderByNumber.currentOrder;

export const selectCurrentOrderIsLoading = (state: RootState): boolean =>
  state.orderByNumber.isLoading;

export const selectUser = (state: RootState): TUser | null => state.user.user;

export const selectIsAuthChecked = (state: RootState): boolean =>
  state.user.isAuthChecked;

export const selectUserError = (state: RootState): string | null => state.user.error;
