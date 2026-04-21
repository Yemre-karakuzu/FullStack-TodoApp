import React from 'react';
import { addTodo as apiAddTodo, getTodos } from '../helpers/todoApi';

function TodoInput({ inputValue, setInputValue, setTodos }) {
  const addTodo = async () => {
    if (inputValue.trim() !== '') {
      try {
        await apiAddTodo(inputValue);
        const todos = await getTodos();
        setTodos(todos);
        setInputValue('');
      } catch (error) {
        // Error handled in api functions
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Yeni görev ekleyin..."
      />
      <button onClick={addTodo}>Ekle</button>
    </div>
  );
}

export default TodoInput;