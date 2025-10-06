import { render, screen } from '@testing-library/react';
import Header from './Header';

test('look for todo header', () => {
  render(<Header title="todo"/>);
  const linkElement = screen.getByText(/TODO/i);
  expect(linkElement).toBeInTheDocument();
});

test('look for todo header', () => {
    render(<Header title="todo"/>);
    const linkElement = screen.getByRole("heading",{name:"Duplicate"});
    expect(linkElement).toBeInTheDocument();
  });

  test('look for todo header', () => {
    render(<Header title="todo"/>);
    const linkElement = screen.getByTestId("mainHeader");
    expect(linkElement).toBeInTheDocument();
  });

  test('look for todo header',async () => {
    render(<Header title="todo"/>);
    const linkElement =await screen.findByText(/TODO/i);
    expect(linkElement).toBeInTheDocument();
  });

  test('look for todo header',async () => {
    render(<Header title="todo"/>);
    const linkElement = screen.queryByText(/cats/i);
    expect(linkElement).not.toBeInTheDocument();
  });

  test('look for todo header',async () => {
    render(<Header title="todo"/>);
    const linkElement = screen.getAllByRole("heading");
    expect(linkElement.length).toBe(2);
  });