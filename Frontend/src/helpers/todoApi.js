import axios from 'axios';

const API_URL = (process.env.REACT_APP_API_URL || 'http://localhost:8000').replace(/\/$/, '');

export const getTodos = async () => {
  try {
    const response = await axios.get(`${API_URL}/todos`);
    return response.data;
  } catch (error) {
    console.error('Error fetching todos:', error);
    throw error;
  }
};

export const addTodo = async (title) => {
  try {
    await axios.post(`${API_URL}/todos`, { title });
  } catch (error) {
    console.error('Error adding todo:', error);
    throw error;
  }
};

export const deleteTodo = async (id) => {
  try {
    await axios.delete(`${API_URL}/todos/${id}`);
  } catch (error) {
    console.error('Error deleting todo:', error);
    throw error;
  }
};

export const updateTodo = async (id, title, completed) => {
  try {
    await axios.put(`${API_URL}/todos/${id}`, { title, completed });
  } catch (error) {
    console.error('Error updating todo:', error);
    throw error;
  }
};