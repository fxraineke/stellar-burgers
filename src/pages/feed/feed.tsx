import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useEffect } from 'react';

import {
  getFeeds,
  selectFeed,
  selectFeedOrders,
} from '../../services/slices/orders-slice';
import { useDispatch, useSelector } from '../../services/store';

export const Feed = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const orders = useSelector(selectFeedOrders);
  const { isLoading, error } = useSelector(selectFeed);

  useEffect(() => {
    void dispatch(getFeeds());
  }, [dispatch]);

  const handleGetFeeds = (): void => {
    void dispatch(getFeeds());
  };

  if (isLoading) {
    return <Preloader />;
  }

  return (
    <>
      {error && (
        <p className="text text_type_main-default pl-5 pt-10">
          Ошибка загрузки ленты: {error}
        </p>
      )}
      <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />
    </>
  );
};
