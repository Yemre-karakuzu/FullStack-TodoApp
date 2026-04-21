import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TodoInput from '../components/TodoInput';
import * as todoApi from '../helpers/todoApi';

jest.mock('../helpers/todoApi');

describe('TodoInput Component', () => {
  const mockSetInputValue = jest.fn();
  const mockSetTodos = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders input field', () => {
    render(
      <TodoInput
        inputValue=""
        setInputValue={mockSetInputValue}
        setTodos={mockSetTodos}
      />
    );
    const input = screen.getByPlaceholderText('Yeni görev ekleyin...');
    expect(input).toBeInTheDocument();
  });

  test('renders add button', () => {
    render(
      <TodoInput
        inputValue=""
        setInputValue={mockSetInputValue}
        setTodos={mockSetTodos}
      />
    );
    const button = screen.getByText('Ekle');
    expect(button).toBeInTheDocument();
  });

  test('input value changes when user types', () => {
    render(
      <TodoInput
        inputValue="Test"
        setInputValue={mockSetInputValue}
        setTodos={mockSetTodos}
      />
    );
    const input = screen.getByPlaceholderText('Yeni görev ekleyin...');
    fireEvent.change(input, { target: { value: 'New Todo' } });
    expect(mockSetInputValue).toHaveBeenCalledWith('New Todo');
  });

  test('adds todo when add button is clicked', async () => {
    todoApi.addTodo.mockResolvedValue({});
    todoApi.getTodos.mockResolvedValue([]);

    render(
      <TodoInput
        inputValue="New Todo"
        setInputValue={mockSetInputValue}
        setTodos={mockSetTodos}
      />
    );

    const button = screen.getByText('Ekle');
    fireEvent.click(button);

    await waitFor(() => {
      expect(todoApi.addTodo).toHaveBeenCalledWith('New Todo');
    });
  });

  test('does not add empty todo', async () => {
    render(
      <TodoInput
        inputValue=""
        setInputValue={mockSetInputValue}
        setTodos={mockSetTodos}
      />
    );

    const button = screen.getByText('Ekle');
    fireEvent.click(button);

    expect(todoApi.addTodo).not.toHaveBeenCalled();
  });

  test('adds todo when enter key is pressed', async () => {
    todoApi.addTodo.mockResolvedValue({});
    todoApi.getTodos.mockResolvedValue([]);

    render(
      <TodoInput
        inputValue="New Todo"
        setInputValue={mockSetInputValue}
        setTodos={mockSetTodos}
      />
    );

    const input = screen.getByPlaceholderText('Yeni görev ekleyin...');
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter', charCode: 13 });

    await waitFor(() => {
      expect(todoApi.addTodo).toHaveBeenCalledWith('New Todo');
    });
  });
});
