import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from '../Card';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card Content</Card>);
    expect(screen.getByText('Card Content')).toBeInTheDocument();
  });

  it('applies elevated variant by default', () => {
    const { container } = render(<Card>Test</Card>);
    expect(container.firstChild).toHaveClass('card--elevated');
  });

  it('applies outlined variant', () => {
    const { container } = render(<Card variant="outlined">Test</Card>);
    expect(container.firstChild).toHaveClass('card--outlined');
  });

  it('applies padding class', () => {
    const { container } = render(<Card padding="lg">Test</Card>);
    expect(container.firstChild).toHaveClass('card--pad-lg');
  });

  it('applies clickable class when onClick provided', () => {
    const { container } = render(<Card onClick={() => {}}>Test</Card>);
    expect(container.firstChild).toHaveClass('card--clickable');
  });
});
