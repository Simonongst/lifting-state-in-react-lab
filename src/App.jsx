// src/App.jsx

import './App.css';
import BurgerStack from './components/BurgerStack/BurgerStack';
import IngredientList from './components/IngredientList/IngredientList';
import {useState} from 'react'

const App = () => {
  
  const availableIngredients = [
    { name: 'Kaiser Bun', color: 'saddlebrown' },
    { name: 'Sesame Bun', color: 'sandybrown' },
    { name: 'Gluten Free Bun', color: 'peru' },
    { name: 'Lettuce Wrap', color: 'olivedrab' },
    { name: 'Beef Patty', color: '#3F250B' },
    { name: 'Soy Patty', color: '#3F250B' },
    { name: 'Black Bean Patty', color: '#3F250B' },
    { name: 'Chicken Patty', color: 'burlywood' },
    { name: 'Lettuce', color: 'lawngreen' },
    { name: 'Tomato', color: 'tomato' },
    { name: 'Bacon', color: 'maroon' },
    { name: 'Onion', color: 'lightyellow' },
    { name: 'Cheddar Cheese', color: '#FDE18B' },
    { name: 'Swiss Cheese', color: '#F1E1A8' },
  ];

  const [ingredients, setIngredients] = useState(availableIngredients);
  const [stack, setStack] = useState([]);

  const addToBurger = (item) => {
    setStack([item, ...stack]);
    setIngredients(ingredients.filter((el) => el.name !== item.name))
  }

  const removeFromBurger = (item) => {
    setIngredients([item, ...ingredients]);
    setStack(stack.filter((el) => el.name !== item.name))
  }

  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
       <IngredientList ingredients={ingredients} addToBurger={addToBurger}/>
       <BurgerStack stack={stack} removeFromBurger={removeFromBurger}/>
      </section>
    </main>
  );
};

export default App;
