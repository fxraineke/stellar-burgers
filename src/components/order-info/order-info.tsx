import { getOrderByNumberApi } from '@api';
import { selectFeedOrders, selectIngredients, selectUserOrders } from '@selectors';
import { fetchIngredients } from '@slices/ingredients/ingredients-slice';
import { Preloader, OrderInfoUI } from '@ui';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';

import type { TIngredient, TOrder } from '@utils-types';

export const OrderInfo = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { number } = useParams<{ number: string }>();
  const orderNumber = Number(number);

  const ingredients = useSelector(selectIngredients);
  const feedOrders = useSelector(selectFeedOrders);
  const userOrders = useSelector(selectUserOrders);
  const [fetchedOrder, setFetchedOrder] = useState<TOrder | null>(null);

  useEffect(() => {
    if (!ingredients.length) {
      void dispatch(fetchIngredients());
    }
  }, [dispatch, ingredients.length]);

  useEffect(() => {
    const inStore =
      feedOrders.some((o) => o.number === orderNumber) ||
      userOrders.some((o) => o.number === orderNumber);
    if (inStore || fetchedOrder?.number === orderNumber) return;
    getOrderByNumberApi(orderNumber)
      .then((res) => setFetchedOrder(res.orders[0] ?? null))
      .catch(() => setFetchedOrder(null));
  }, [feedOrders, userOrders, orderNumber, fetchedOrder]);

  const orderData: TOrder | null = useMemo(() => {
    const fromFeed = feedOrders.find((o) => o.number === orderNumber);
    if (fromFeed) return fromFeed;

    const fromUser = userOrders.find((o) => o.number === orderNumber);
    if (fromUser) return fromUser;

    return fetchedOrder?.number === orderNumber ? fetchedOrder : null;
  }, [feedOrders, userOrders, orderNumber, fetchedOrder]);

  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1,
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total,
    };
  }, [orderData, ingredients]);

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
