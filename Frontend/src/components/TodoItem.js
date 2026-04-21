import React, { useState } from 'react';
import { deleteTodo as apiDeleteTodo, getTodos, updateTodo as apiUpdateTodo } from '../helpers/todoApi';

function TodoItem({ todo, setTodos }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isDeleting, setIsDeleting] = useState(false);

  const toggleTodo = async (id) => {
    try {
      const updatedTodo = todo;
      await apiUpdateTodo(id, updatedTodo.title, !updatedTodo.completed);
      const todos = await getTodos();
      setTodos(todos);
    } catch (error) {
      // Error handled in api
    }
  };

  const deleteTodo = async (id) => {
    try {
      setIsDeleting(true);
      await new Promise(resolve => setTimeout(resolve, 300));
      await apiDeleteTodo(id);
      const todos = await getTodos();
      setTodos(todos);
    } catch (error) {
      // Error handled in api
      setIsDeleting(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await apiUpdateTodo(todo.id, editTitle, todo.completed);
      const todos = await getTodos();
      setTodos(todos);
      setIsEditing(false);
    } catch (error) {
      // Error handled in api
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  return (
    <li className={`${todo.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : 'fade-in'}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            autoFocus
            className="edit-input"
          />
          <button onClick={handleSave}>Kaydet</button>
          <button onClick={handleCancel}>İptal</button>
        </>
      ) : (
        <>
          <span onClick={() => toggleTodo(todo.id)}>{todo.title}</span>
          <button onClick={handleEdit}>Düzenle</button>
          <button onClick={() => deleteTodo(todo.id)}>Sil</button>
        </>
      )}
    </li>
  );
}

export default TodoItem;