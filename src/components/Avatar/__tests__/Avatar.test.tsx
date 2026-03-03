import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import Avatar from '../Avatar';

describe('Avatar', () => {
  it('renders fallback icon when no src', () => {
    const { container } = render(<Avatar />);
    expect(container.querySelector('.avatar__fallback')).toBeInTheDocument();
  });

  it('renders image when src provided', () => {
    const { container } = render(<Avatar src="https://example.com/pet.jpg" alt="Pet" />);
    const img = container.querySelector('.avatar__img') as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toBe('https://example.com/pet.jpg');
  });

  it('applies size class', () => {
    const { container } = render(<Avatar size="xl" />);
    expect(container.firstChild).toHaveClass('avatar--xl');
  });

  it('shows online status indicator', () => {
    const { container } = render(<Avatar online />);
    expect(container.querySelector('.avatar__status--online')).toBeInTheDocument();
  });
});
