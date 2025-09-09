// src/components/BurgerStack/BurgerStack.jsx

const BurgerStack = (props) => {
  return (
    <ul>
        {props.stack.map((item, index) => (
            <li key={index} 
                style={{ backgroundColor: item.color}}>{item.name} 
            </li>
        ))}
    </ul>
  );
};

export default BurgerStack;
