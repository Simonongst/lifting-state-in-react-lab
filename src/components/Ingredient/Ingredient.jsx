
const Ingredient = ({ index, item, addToBurger, removeFromBurger, action }) => {
  return (
    <li style={{ backgroundColor: item.color }}>
      {item.name}
      {action === 'add' && <button onClick={() => addToBurger(item)}>+</button>}
      {action === 'remove' && <button onClick={() => removeFromBurger(index)}>-</button>}
    </li>
  )
}

export default Ingredient