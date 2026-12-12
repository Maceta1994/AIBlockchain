// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AIBlockchain title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AIBlockchain/i);
    expect(titleElement).toBeInTheDocument();
});
