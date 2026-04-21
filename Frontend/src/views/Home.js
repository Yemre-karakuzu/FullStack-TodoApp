import React, { useState, useEffect } from 'react';
import TodoInput from '../components/TodoInput';
import TodoList from '../components/TodoList';
import { getTodos } from '../helpers/todoApi';

function Home() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const todos = await getTodos();
        setTodos(todos);
      } catch (error) {
        // Error handled in getTodos
      }
    };
    loadTodos();
  }, []);

  return (
    <div className="App">
      <h1>Todo App</h1>
      <TodoInput
        inputValue={inputValue}
        setInputValue={setInputValue}
        setTodos={setTodos}
      />
      <TodoList
        todos={todos}
        setTodos={setTodos}
      />
    </div>
  );
}

export default Home;
