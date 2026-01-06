import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import Counter from '../components/counter';

test('renders initial counter value as 0', () => {
  render(<Counter />);
  expect(screen.getByText('0')).toBeInTheDocument();
});

test('has increase and decrease buttons', () => {
  render(<Counter />);
  expect(screen.getByRole('button', { name: /increase/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /decrease/i })).toBeInTheDocument();
});

test('increase button increments counter', async () => {
  render(<Counter />);
  const user = userEvent.setup();
  const inc = screen.getByRole('button', { name: /increase/i });
  await user.click(inc);
  expect(await screen.findByText('1')).toBeInTheDocument();
});

test('decrease button decrements counter', async () => {
  render(<Counter />);
  const user = userEvent.setup();
  const dec = screen.getByRole('button', { name: /decrease/i });
  await user.click(dec);
  expect(await screen.findByText('-1')).toBeInTheDocument();
});

test('multiple clicks update counter correctly', async () => {
  render(<Counter />);
  const user = userEvent.setup();
  const inc = screen.getByRole('button', { name: /increase/i });
  const dec = screen.getByRole('button', { name: /decrease/i });
  await user.click(inc);
  await user.click(inc);
  await user.click(dec);
  expect(await screen.findByText('1')).toBeInTheDocument();
});
