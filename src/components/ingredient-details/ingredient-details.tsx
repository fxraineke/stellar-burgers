import { IngredientDetailsUI, Preloader } from '@ui';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import {
  fetchIngredients,
  selectIngredients,
  selectIsIngredientsLoading,
} from '../../services/slices/ingredients-slice';
import { useDispatch, useSelector } from '../../services/store';

export const IngredientDetails = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const ingredients = useSelector(selectIngredients);
  const isLoading = useSelector(selectIsIngredientsLoading);

  useEffect(() => {
    if (!ingredients.length) void dispatch(fetchIngredients());
  }, [dispatch, ingredients.length]);

  const ingredientData = ingredients.find((item) => item._id === id) ?? null;

  if (isLoading) {
    return <Preloader />;
  }

  if (!ingredientData) {
    return <p className="text text_type_main-medium pl-5 pt-10">Ингредиент не найден</p>;
  }

  return <IngredientDetailsUI ingredientData={ingredientData} />;
};
