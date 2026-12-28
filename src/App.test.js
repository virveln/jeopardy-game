import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the start page controls', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /play game/i })).toBeInTheDocument();
});
