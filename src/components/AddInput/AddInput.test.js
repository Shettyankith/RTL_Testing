import { fireEvent, render, screen } from '@testing-library/react';
import AddInput from './AddInput';

const mockSetTodos = jest.fn();

describe("Test AddInput", () => {
    test('render input element', () => {
        render(<AddInput todos={[]}
            setTodos={mockSetTodos}
        />);
        const inputElement = screen.getByPlaceholderText(/Add a new task here.../i);
        expect(inputElement).toBeInTheDocument();
    });

    test('change input element value', () => {
        render(<AddInput todos={[]}
            setTodos={mockSetTodos}
        />);
        const inputElement = screen.getByPlaceholderText(/Add a new task here.../i);
        fireEvent.change(inputElement,{target:{value:"Task 1"}})
        expect(inputElement.value).toBe("Task 1");
    });

    test('empty input element value when add button clicked', () => {
        render(<AddInput todos={[]}
            setTodos={mockSetTodos}
        />);
        const inputElement = screen.getByPlaceholderText(/Add a new task here.../i);
        const buttonElement = screen.getByRole("button",{value:"Add"});
        fireEvent.change(inputElement,{target:{value:"Task 1"}});
        fireEvent.click(buttonElement);
        expect(inputElement.value).toBe("");
    });
})