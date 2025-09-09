// src/components/IngredientList/IngredientList.jsx

const IngredientList = (props) => {
  return (
    <ul>
        {props.ingredients.map((item, index) => (
            <li key={index} 
                style={{ backgroundColor: item.color}}>{item.name} 
                <button onClick={() => props.addToBurger(item)}>+</button>
            </li>
        ))}
    </ul>
  );
};

export default IngredientList;
