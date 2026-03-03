import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Tag from '../Tag';

describe('Tag', () => {
  it('renders children', () => {
    render(<Tag>日常</Tag>);
    expect(screen.getByText('日常')).toBeInTheDocument();
  });

  it('applies active class when active', () => {
    const { container } = render(<Tag active>Active</Tag>);
    expect(container.firstChild).toHaveClass('tag--active');
  });

  it('does not apply active class by default', () => {
    const { container } = render(<Tag>Inactive</Tag>);
    expect(container.firstChild).not.toHaveClass('tag--active');
  });

  it('calls onClick handler', async () => {
    const user = userEvent.setup();
    let clicked = false;
    render(<Tag onClick={() => { clicked = true; }}>Click</Tag>);
    await user.click(screen.getByText('Click'));
    expect(clicked).toBe(true);
  });
});
