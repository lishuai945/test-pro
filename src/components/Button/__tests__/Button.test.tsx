import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '../Button';

describe('Button', () => {
  it('renders with children text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('applies primary variant by default', () => {
    const { container } = render(<Button>Test</Button>);
    expect(container.firstChild).toHaveClass('btn--primary');
  });

  it('applies specified variant', () => {
    const { container } = render(<Button variant="outline">Test</Button>);
    expect(container.firstChild).toHaveClass('btn--outline');
  });

  it('applies size class', () => {
    const { container } = render(<Button size="lg">Test</Button>);
    expect(container.firstChild).toHaveClass('btn--lg');
  });

  it('applies full width class', () => {
    const { container } = render(<Button fullWidth>Test</Button>);
    expect(container.firstChild).toHaveClass('btn--full');
  });

  it('renders icon when provided', () => {
    render(<Button icon="pets">Test</Button>);
    expect(screen.getByText('pets')).toBeInTheDocument();
  });

  it('calls onClick handler', async () => {
    const user = userEvent.setup();
    let clicked = false;
    render(<Button onClick={() => { clicked = true; }}>Click</Button>);
    await user.click(screen.getByText('Click'));
    expect(clicked).toBe(true);
  });

  it('renders as icon-only button', () => {
    const { container } = render(<Button icon="close" iconOnly />);
    expect(container.firstChild).toHaveClass('btn--icon-only');
  });
});
