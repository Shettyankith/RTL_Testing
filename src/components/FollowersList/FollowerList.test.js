import { fireEvent, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom/cjs/react-router-dom';
import FollowersList from './FollowersList';

const MockFollowerlist = () => {
    return (
        <BrowserRouter>
            <FollowersList />
        </BrowserRouter>
    )
}

// describe('Testing follower API and frontend', () => {
    test('test for single follower card', async () => {
        render(<MockFollowerlist />);
        const followerDivElement = await screen.findByTestId("follower-0");
        expect(followerDivElement).toBeInTheDocument();
    });
// })