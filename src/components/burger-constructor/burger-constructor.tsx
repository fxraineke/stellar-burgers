import { Modal } from '@components';
import { BurgerConstructorUI } from '@ui';
import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { getCookie } from '@utils/cookie';

import {
  selectConstructorItems,
  clearConstructor,
} from '../../services/slices/constructor-slice';
import {
  clearOrderModal,
  orderBurger,
  selectOrderError,
  selectOrderModalData,
  selectOrderRequest,
} from '../../services/slices/order-slice';
import { useSelector, useDispatch } from '../../services/store';

import type { TConstructorIngredient } from '@utils-types';

export const BurgerConstructor = (): React.JSX.Element | null => {
  const constructorItems = useSelector(selectConstructorItems);
  const orderRequest = useSelector(selectOrderRequest);
  const orderModalData = useSelector(selectOrderModalData);
  const orderError = useSelector(selectOrderError);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const onOrderClick = (): void => {
    if (!constructorItems.bun || orderRequest) return;
    const isAuth = getCookie('accessToken');
    if (!isAuth) {
      void navigate('/login', { state: { from: location.pathname } });
      return;
    }
    const ingredientIds = [
      constructorItems.bun._id,
      ...constructorItems.ingredients.map((item) => item._id),
    ];
    void dispatch(orderBurger(ingredientIds));
  };

  const closeOrderModal = (): void => {
    dispatch(clearOrderModal());
    dispatch(clearConstructor());
  };

  const closeOrderErrorModal = (): void => {
    dispatch(clearOrderModal());
  };

  const price = useMemo(
    () =>
      (constructorItems.bun ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  return (
    <>
      <BurgerConstructorUI
        price={price}
        orderRequest={orderRequest}
        constructorItems={constructorItems}
        orderModalData={orderModalData}
        onOrderClick={onOrderClick}
        closeOrderModal={closeOrderModal}
      />
      {orderError && !orderRequest && (
        <Modal title="Ошибка" onClose={closeOrderErrorModal}>
          <p className="text text_type_main-default pb-10 pt-10">
            Не удалось оформить заказ: {orderError}
          </p>
        </Modal>
      )}
    </>
  );
};
