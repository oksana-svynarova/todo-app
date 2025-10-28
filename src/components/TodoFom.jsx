import { useState } from 'react';
import '../App.css'

function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Education');
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if(title.trim() === '') return;

    onAddTodo(title, category, checked);
    setTitle('');
    setCategory('Education');
    setChecked(false);
  }

  return (
    <form onSubmit={handleSubmit} className='form mb-5 w-full flex justify-between'>
      <input
        type='text'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder='Enter new ToDo...'
        className='mr-3 flex-1 border border-gray-300 rounded-md py-2 px-2 grow'
      />
      <select value={category}
        onChange={(e) => setCategory(e.target.value)}
        className='mr-3 border border-gray-300 rounded-md px-2'>
        <option value='Education' className='text-purple-900 font-medium'>Education</option>
        <option value='Work' className='text-purple-900 font-medium'>Work</option>
        <option value='Health' className='text-purple-900 font-medium'>Health</option>
        <option value='Other' className='text-purple-900 font-medium'>Other</option>
      </select>
      <button type='submit' className='bg-purple-400/50 py-2 px-4 rounded-xl'>Add Todo</button>
    </form>
  )
}

export default TodoForm