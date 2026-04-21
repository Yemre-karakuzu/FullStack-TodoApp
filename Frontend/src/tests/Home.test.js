import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Home from '../views/Home';
import * as todoApi from '../helpers/todoApi';

jest.mock('../helpers/todoApi');
jest.mock('../components/TodoInput', () => {
  return function DummyTodoInput() {
    return <div data-testid="todo-input">Todo Input</div>;
  };
});
jest.mock('../components/TodoList', () => {
  return function DummyTodoList() {
    return <div data-testid="todo-list">Todo List</div>;
  };
});

describe('Home View', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders home page title', async () => {
    todoApi.getTodos.mockResolvedValue([]);
    render(<Home />);
    await waitFor(() => {
      expect(screen.getByText('Todo App')).toBeInTheDocument();
    });
  });

  test('renders TodoInput component', async () => {
    todoApi.getTodos.mockResolvedValue([]);
    render(<Home />);
    await waitFor(() => {
      expect(screen.getByTestId('todo-input')).toBeInTheDocument();
    });
  });

  test('renders TodoList component', async () => {
    todoApi.getTodos.mockResolvedValue([]);
    render(<Home />);
    await waitFor(() => {
      expect(screen.getByTestId('todo-list')).toBeInTheDocument();
    });
  });

  test('loads todos on mount', async () => {
    const mockTodos = [
      { id: 1, title: 'Todo 1', completed: false }
    ];
    todoApi.getTodos.mockResolvedValue(mockTodos);

    render(<Home />);

    await waitFor(() => {
      expect(todoApi.getTodos).toHaveBeenCalled();
    });
  });

  test('handles error when loading todos', async () => {
    todoApi.getTodos.mockRejectedValue(new Error('API Error'));
    
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    
    render(<Home />);

    await waitFor(() => {
      expect(todoApi.getTodos).toHaveBeenCalled();
    });

    consoleErrorSpy.mockRestore();
  });
});
