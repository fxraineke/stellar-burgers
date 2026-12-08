import { getOrderByNumberApi } from '@api';
import { Preloader, OrderInfoUI } from '@ui';
import { useMemo, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import {
  fetchIngredients,
  selectIngredients,
} from '../../services/slices/ingredients-slice';
import { selectFeedOrders, selectUserOrders } from '../../services/slices/orders-slice';
import { useDispatch, useSelector } from '../../services/store';

import type { TIngredient, TOrder } from '@utils-types';

export const OrderInfo = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { number } = useParams<{ number: string }>();

  const ingredients = useSelector(selectIngredients);
  const feedOrders = useSelector(selectFeedOrders);
  const userOrders = useSelector(selectUserOrders);

  const [fetchedOrder, setFetchedOrder] = useState<TOrder | null>(null);
  const [isFetchFailed, setIsFetchFailed] = useState(false);

  useEffect(() => {
    if (!ingredients.length) void dispatch(fetchIngredients());
  }, [dispatch, ingredients.length]);

  const orderData =
    [...feedOrders, ...userOrders].find((item) => item.number === Number(number)) ??
    fetchedOrder;

  useEffect(() => {
    if (orderData) return;
    void getOrderByNumberApi(Number(number))
      .then((data) => {
        setFetchedOrder(data.orders[0] ?? null);
        setIsFetchFailed(false);
      })
      .catch(() => {
        setFetchedOrder(null);
        setIsFetchFailed(true);
      });
  }, [number, orderData]);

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
    if (isFetchFailed || fetchedOrder === null) {
      return <p className="text text_type_main-medium pl-5 pt-10">Заказ не найден</p>;
    }
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
