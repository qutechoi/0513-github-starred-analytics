import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Dashboard } from '../components/dashboard/Dashboard';

describe('Dashboard username presets', () => {
  it('renders famous username presets and still allows direct typing', async () => {
    render(<Dashboard />);

    const presetSelect = screen.getByLabelText('Famous GitHub users');
    expect(presetSelect.querySelectorAll('option')).toHaveLength(21);
    expect(screen.getByRole('option', { name: 'Linus Torvalds — torvalds' })).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Evan You — yyx990803' })).toBeTruthy();

    await userEvent.selectOptions(presetSelect, 'gaearon');
    expect((screen.getByLabelText('GitHub username') as HTMLInputElement).value).toBe('gaearon');

    await userEvent.clear(screen.getByLabelText('GitHub username'));
    await userEvent.type(screen.getByLabelText('GitHub username'), 'custom-user');
    expect((screen.getByLabelText('GitHub username') as HTMLInputElement).value).toBe('custom-user');
  });
});
