import { selectFeed, selectFeedOrders } from '@selectors';
import { getFeeds } from '@slices/orders/orders-slice';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useEffect } from 'react';

import { useDispatch, useSelector } from '@services/store';

export const Feed = (): React.JSX.Element => {
  const dispatch = useDispatch();

  const feed = useSelector(selectFeed);
  const orders = useSelector(selectFeedOrders);

  useEffect(() => {
    if (!orders.length) {
      void dispatch(getFeeds());
    }
  }, [dispatch, orders.length]);

  const handleGetFeeds = (): void => {
    void dispatch(getFeeds());
  };

  if (feed.isLoading || !orders.length) {
    return <Preloader />;
  }

  return <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />;
};
