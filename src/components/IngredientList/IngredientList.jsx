// src/components/IngredientList/IngredientList.jsx

import Ingredient from "../Ingredient/Ingredient";

const IngredientList = ({ ingredient, addToBurger }) => {
  return (
    <ul>
        {ingredient.map((name, index) => (
            <Ingredient 
                key={index}
                index={index}
                item={name}
                addToBurger={addToBurger}
                action={'add'}
            />
        ))}
    </ul>
  );
};

export default IngredientList;
