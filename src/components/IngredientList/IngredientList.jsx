// src/components/IngredientList/IngredientList.jsx

import Ingredient from "../Ingredient/Ingredient";

const IngredientList = ({ ingredient, addToBurger }) => {
  return (
    <ul>
        {ingredient.map((item, index) => (
            <Ingredient 
                key={index}
                item={item}
                onClick={addToBurger}
                action={'add'}
            />
        ))}
    </ul>
  );
};

export default IngredientList;
