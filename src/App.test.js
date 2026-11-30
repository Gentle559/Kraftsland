import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the 404 page when navigating to an unknown route', () => {
    window.history.pushState({}, '', '/invalid-route');

    render(<App />);

    expect(screen.getByText(/404 not found/i)).toBeInTheDocument();
});