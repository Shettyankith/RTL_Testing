import { render, screen } from '@testing-library/react';
import TodoFooter from './TodoFooter';
import { BrowserRouter } from 'react-router-dom/cjs/react-router-dom';

const MockTodoFooter=({numberOfIncompleteTasks})=>{
    return (
        <BrowserRouter>
        <TodoFooter numberOfIncompleteTasks={numberOfIncompleteTasks}/>
        </BrowserRouter>
    )
}

test('count singular task in footer', () => {
  render(<MockTodoFooter numberOfIncompleteTasks={1}/>);
  const responseElement = screen.getByText(/1 task left/i);
  expect(responseElement).toBeInTheDocument();
});


describe("test for footer diff assertion methods",()=>{
    describe("test for footer diff assertion methods 1",()=>{
        test('count singular task in footer is visible to user', () => {
            render(<MockTodoFooter numberOfIncompleteTasks={1}/>);
            const responseElement = screen.getByText(/1 task left/i);
            expect(responseElement).toBeVisible();
          });
    })
    
    
      test('contains p tag in html', () => {
        render(<MockTodoFooter numberOfIncompleteTasks={1}/>);
        const responseElement = screen.getByText(/1 task left/i);
        expect(responseElement).toContainHTML("p");
      });
})