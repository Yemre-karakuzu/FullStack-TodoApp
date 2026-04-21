import React from 'react';
import { render, screen } from '@testing-library/react';
import TodoList from '../components/TodoList';

jest.mock('../components/TodoItem', () => {
  return function DummyTodoItem() {
    return <div data-testid="todo-item">Todo Item</div>;
  };
});

describe('TodoList Component', () => {
  test('renders empty list when no todos', () => {
    const mockSetTodos = jest.fn();
    render(<TodoList todos={[]} setTodos={mockSetTodos} />);
    
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
    expect(list.children.length).toBe(0);
  });

  test('renders todo items', () => {
    const mockTodos = [
      { id: 1, title: 'Todo 1', completed: false },
      { id: 2, title: 'Todo 2', completed: true }
    ];
    const mockSetTodos = jest.fn();

    render(<TodoList todos={mockTodos} setTodos={mockSetTodos} />);
    
    const todoItems = screen.getAllByTestId('todo-item');
    expect(todoItems.length).toBe(2);
  });

  test('renders correct number of todo items', () => {
    const mockTodos = [
      { id: 1, title: 'Todo 1', completed: false },
      { id: 2, title: 'Todo 2', completed: false },
      { id: 3, title: 'Todo 3', completed: true }
    ];
    const mockSetTodos = jest.fn();

    render(<TodoList todos={mockTodos} setTodos={mockSetTodos} />);
    
    const todoItems = screen.getAllByTestId('todo-item');
    expect(todoItems.length).toBe(3);
  });
});
