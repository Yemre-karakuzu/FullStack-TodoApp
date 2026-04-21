import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TodoItem from '../components/TodoItem';
import * as todoApi from '../helpers/todoApi';

jest.mock('../helpers/todoApi');

describe('TodoItem Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    completed: false
  };

  const mockSetTodos = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders todo title', () => {
    render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />);
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
  });

  test('renders edit button', () => {
    render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />);
    expect(screen.getByText('Düzenle')).toBeInTheDocument();
  });

  test('renders delete button', () => {
    render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />);
    expect(screen.getByText('Sil')).toBeInTheDocument();
  });

  test('shows edit input when edit button is clicked', () => {
    render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />);
    const editButton = screen.getByText('Düzenle');
    fireEvent.click(editButton);
    const input = screen.getByDisplayValue('Test Todo');
    expect(input).toBeInTheDocument();
  });

  test('updates todo when save is clicked', async () => {
    todoApi.updateTodo.mockResolvedValue({});
    todoApi.getTodos.mockResolvedValue([]);

    render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />);
    
    const editButton = screen.getByText('Düzenle');
    fireEvent.click(editButton);
    
    const input = screen.getByDisplayValue('Test Todo');
    fireEvent.change(input, { target: { value: 'Updated Todo' } });
    
    const saveButton = screen.getByText('Kaydet');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(todoApi.updateTodo).toHaveBeenCalled();
    });
  });

  test('completes todo when clicked', async () => {
    todoApi.updateTodo.mockResolvedValue({});
    todoApi.getTodos.mockResolvedValue([]);

    render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />);
    
    const todoSpan = screen.getByText('Test Todo');
    fireEvent.click(todoSpan);

    await waitFor(() => {
      expect(todoApi.updateTodo).toHaveBeenCalledWith(1, 'Test Todo', true);
    });
  });

  test('deletes todo when delete button is clicked', async () => {
    todoApi.deleteTodo.mockResolvedValue({});
    todoApi.getTodos.mockResolvedValue([]);

    render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />);
    
    const deleteButton = screen.getByText('Sil');
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(todoApi.deleteTodo).toHaveBeenCalledWith(1);
    });
  });
});
