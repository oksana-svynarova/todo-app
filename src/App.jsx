import { useEffect, useState } from 'react';
import axios from 'axios';
import TodoForm from './components/TodoFom';
import TodoList from './components/TodoList';
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);
  const [sortAsc, setSortAsc] = useState(true);

  // useEffect(() => {
  //   const URL = 'https://jsonplaceholder.typicode.com/todos?_limit=3';
  //   fetch(URL)
  //   .then((response) => response.json())
  //   .then((data) => setTodos(data))
  //   .catch((error) => {
  //     console.error('Error in dowload', error);
  //   })
  // }, []);

  useEffect(() => {
    const saveTodos = localStorage.getItem('todos');
    if (saveTodos) {
      setTodos(JSON.parse(saveTodos))
    } else {
      const URL = 'https://jsonplaceholder.typicode.com/todos?_limit=3';
      const fetchToDos = async () =>{
        try {
          const response = await axios.get(URL);
          const todosWithDefaults = response.data.map(todo => ({
          ...todo,
          category: 'Other',
          checked: todo.completed || false
        }));
          setTodos(todosWithDefaults);
        } catch (err) {
          console.log(err)
        }
      };
      fetchToDos();
    }
  }, [])  // дужки ожначають що виконано буде лише один раз

  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem('todos', JSON.stringify(todos))
    }
  },[todos])

  const addTodo = (title, category, checked) => {
    let count = todos.length + 1;
    const newTodo = {
      id: count, title, category, checked
    };
    setTodos([...todos, newTodo]);
  }

  const deleteTodo = (id) => {
    const updateTodos = todos
                        .filter((todo) => todo.id !== id)
                        .map((todo, index) => ({
                          ...todo,
                          id: index + 1,
                        }))
    setTodos(updateTodos);
  }

  const sortTodos = () => {
    const sorted = [...todos].sort((a, b) => {
      if(a.title.toLowerCase() < b.title.toLowerCase()) return sortAsc ? -1 : 1;
      if(a.title.toLowerCase() > b.title.toLowerCase()) return sortAsc ? 1 : -1;
      return 0;
    })
    setTodos(sorted);
    setSortAsc(!sortAsc);
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, checked: !todo.checked } : todo
    ));
  }

  return (
    <div className="bg-grey p-5 flex flex-col items-center w-3xl">
      <h1 className='text-5xl text-purple-400 text-center mb-4'>My Todo List</h1>
      <TodoForm onAddTodo = {addTodo}/>
      <button onClick={sortTodos} className='bg-purple-400/50 py-2 px-4 rounded-xl mb-5'>Sort {sortAsc ? 'A - Z' : 'Z - A'}</button>
      <TodoList todos={todos} onToggleTodo={toggleTodo} onDeleteTodo={deleteTodo} />
    </div>
  )
}

export default App
