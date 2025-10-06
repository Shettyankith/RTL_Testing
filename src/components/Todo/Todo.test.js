import { fireEvent, render, screen } from '@testing-library/react';
import Todo from './Todo';
import { BrowserRouter } from 'react-router-dom/cjs/react-router-dom';

const MockTodoFooter = ({ }) => {
    return (
        <BrowserRouter>
            <Todo />
        </BrowserRouter>
    )
}

const addTodo = (taks) => {
    const inputElement = screen.getByPlaceholderText(/Add a new task here.../i);
    const buttonElement = screen.getByRole("button");
    taks.forEach((task) => {
        fireEvent.change(inputElement, { target: { value: task } })
        fireEvent.click(buttonElement);
    })
}

test('test for adding a single todo', () => {
    render(<MockTodoFooter />);
    const inputElement = screen.getByPlaceholderText(/Add a new task here.../i);
    const buttonElement = screen.getByRole("button");
    fireEvent.change(inputElement, { target: { value: "Task 1" } })
    fireEvent.click(buttonElement);
    const divElement = screen.getByText("Task 1")
    expect(divElement).toBeInTheDocument();
});

test('Add multiple todos', () => {
    render(<MockTodoFooter />);
    addTodo(["task 1", "task 2", "task 3"])
    const divElement = screen.getAllByTestId("todoCotainer")
    expect(divElement.length).toBe(3);
});

test('Todo item does not have class that strikes the todo', () => {
    render(<MockTodoFooter />);
   addTodo(["Task 1"])
    const divElement = screen.getByText("Task 1")
    expect(divElement).not.toHaveClass("todo-item-active");
});

test('Todo item has class that strikes the todo', () => {
    render(<MockTodoFooter />);
   addTodo(["Task 1"])
    const divElement = screen.getByText("Task 1")
    fireEvent.click(divElement);
    expect(divElement).toHaveClass("todo-item-active");
});