import { selectUserOrders, selectUserOrdersIsLoading } from '@selectors';
import { getUserOrders } from '@slices/orders/orders-slice';
import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import { useDispatch, useSelector } from '@services/store';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useDispatch();

  const orders = useSelector(selectUserOrders);
  const isLoading = useSelector(selectUserOrdersIsLoading);

  useEffect(() => {
    if (!orders.length) {
      void dispatch(getUserOrders());
    }
  }, [dispatch, orders.length]);

  if (isLoading) {
    return <Preloader />;
  }

  const sorted = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return <ProfileOrdersUI orders={sorted} />;
};
