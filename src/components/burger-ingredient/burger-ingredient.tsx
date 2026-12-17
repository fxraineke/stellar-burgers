import { addIngredient } from '@slices/constructor/constructor-slice';
import { BurgerIngredientUI } from '@ui';
import { memo } from 'react';
import { useLocation } from 'react-router-dom';

import { useDispatch } from '@services/store';

import type { TBurgerIngredientProps } from './type';

export const BurgerIngredient = memo(function BurgerIngredient(
  props: TBurgerIngredientProps
): React.JSX.Element {
  const dispatch = useDispatch();
  const location = useLocation();

  const handleAdd = (): void => {
    dispatch(addIngredient(props.ingredient));
  };

  return (
    <BurgerIngredientUI
      ingredient={props.ingredient}
      count={props.count}
      locationState={{ background: location }}
      handleAdd={handleAdd}
    />
  );
});
