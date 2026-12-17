import { selectIngredients, selectIsIngredientsLoading } from '@selectors';
import { fetchIngredients } from '@slices/ingredients/ingredients-slice';
import { Preloader, IngredientDetailsUI } from '@ui';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';

export const IngredientDetails = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { id } = useParams<{ id: string }>();

  const ingredients = useSelector(selectIngredients);
  const isLoading = useSelector(selectIsIngredientsLoading);

  useEffect(() => {
    if (!ingredients.length) {
      void dispatch(fetchIngredients());
    }
  }, [dispatch, ingredients.length]);

  const ingredientData = ingredients.find((item) => item._id === id) ?? null;

  if (isLoading || !ingredientData) {
    return <Preloader />;
  }

  return <IngredientDetailsUI ingredientData={ingredientData} />;
};
