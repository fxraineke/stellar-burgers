import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import {
  getUserOrders,
  selectUserOrders,
  selectUserOrdersError,
  selectUserOrdersIsLoading,
} from '../../services/slices/orders-slice';
import { useDispatch, useSelector } from '../../services/store';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const orders = useSelector(selectUserOrders);
  const isLoading = useSelector(selectUserOrdersIsLoading);
  const error = useSelector(selectUserOrdersError);

  useEffect(() => {
    void dispatch(getUserOrders());
  }, [dispatch]);

  if (isLoading) {
    return <Preloader />;
  }

  return (
    <>
      {error && (
        <p className="text text_type_main-default pl-5 pt-10">
          Ошибка загрузки заказов: {error}
        </p>
      )}
      <ProfileOrdersUI orders={orders} />
    </>
  );
};
