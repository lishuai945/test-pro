import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Badge from '../Badge';

describe('Badge', () => {
  it('renders children text', () => {
    render(<Badge>疫苗齐全</Badge>);
    expect(screen.getByText('疫苗齐全')).toBeInTheDocument();
  });

  it('applies default variant', () => {
    const { container } = render(<Badge>Test</Badge>);
    expect(container.firstChild).toHaveClass('badge--default');
  });

  it('applies success variant', () => {
    const { container } = render(<Badge variant="success">Test</Badge>);
    expect(container.firstChild).toHaveClass('badge--success');
  });

  it('renders icon when provided', () => {
    render(<Badge icon="check_circle">Test</Badge>);
    expect(screen.getByText('check_circle')).toBeInTheDocument();
  });

  it('applies size class', () => {
    const { container } = render(<Badge size="sm">Test</Badge>);
    expect(container.firstChild).toHaveClass('badge--sm');
  });
});
