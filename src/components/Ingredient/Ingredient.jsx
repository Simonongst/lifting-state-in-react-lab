
const Ingredient = ({ item, onClick, action }) => {
  return (
    <li style={{ backgroundColor: item.color }}>
      {item.name}
      {action === 'add' && <button onClick={() => onClick(item)}>+</button>}
      {action === 'remove' && <button onClick={() => onClick(item)}>-</button>}
    </li>
  )
}

export default Ingredient