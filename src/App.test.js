// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TokenNFTLaunchpad title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TokenNFTLaunchpad/i);
    expect(titleElement).toBeInTheDocument();
});
