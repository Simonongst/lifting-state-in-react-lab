// src/components/BurgerStack/BurgerStack.jsx

import Ingredient from "../Ingredient/Ingredient";

const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <ul>
        {stack.length === 0 ? (
            <p>No Ingredients</p>
        ) : (
            stack.map((item, index) => (
            <Ingredient 
                key={index}
                item={item}
                onClick={removeFromBurger}
                action={'remove'}
            />
            ))
        )}
    </ul>
  );
};

export default BurgerStack;
