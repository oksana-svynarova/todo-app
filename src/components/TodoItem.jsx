import '../App.css'

const categoryColors = {
  'Education': 'bg-sky-400',
  'Work': 'bg-amber-400',
  'Health': 'bg-green-400',
  'Other': 'bg-fuchsia-400',
}

function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {

  return (
    <li className='px-2 py-3 flex justify-between border-b items-center'>
      <span className='mr-3'>{todo.id}</span>
      <span className={`grow first-letter:uppercase text-start ${todo.checked ? 'line-through text-gray-400' : ''}`}>{todo.title}</span>
      <span className={`text-center w-25 px-3 mr-8 rounded-xl text-black font-medium ${categoryColors[todo.category]}`}>{todo.category}</span>
      <input
          type='checkbox'
          checked={todo.checked}
          onChange={() => onToggleTodo(todo.id)}
          className='mr-8 w-5 h-5'
        />
      <button onClick={() => onDeleteTodo(todo.id)} className='bg-purple-400/50 py-1 px-3 rounded-xl'>Delete</button>
    </li>
  )
}

export default TodoItem;