// src/components/BurgerStack/BurgerStack.jsx

import Ingredient from "../Ingredient/Ingredient";

const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <ul>
        {stack.length === 0 ? (
            <p>No Ingredients</p>
        ) : (
            stack.map((name, index) => (
            <Ingredient 
                key={index}
                index={index}
                item={name}
                removeFromBurger={removeFromBurger}
                action={'remove'}
            />
            ))
        )}
    </ul>
  );
};

export default BurgerStack;
