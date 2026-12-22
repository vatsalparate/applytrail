import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import ApplicationCard from './ApplicationCard.jsx';

const base = { _id: '1', company: 'Acme', role: 'Backend Intern', status: 'applied', location: '', notes: '', followUpDate: null, appliedDate: null };

describe('ApplicationCard', () => {
  it('moves the application when another stage is clicked', async () => {
    const onMove = vi.fn();
    render(<ApplicationCard application={base} onMove={onMove} onEdit={() => {}} onDelete={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: 'Move to Interview' }));
    expect(onMove).toHaveBeenCalledWith('1', 'interview');
  });

  it('does not fire when the current stage is clicked', async () => {
    const onMove = vi.fn();
    render(<ApplicationCard application={base} onMove={onMove} onEdit={() => {}} onDelete={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: 'Move to Applied' }));
    expect(onMove).not.toHaveBeenCalled();
  });

  it('asks for confirmation before deleting', async () => {
    const onDelete = vi.fn();
    render(<ApplicationCard application={base} onMove={() => {}} onEdit={() => {}} onDelete={onDelete} />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onDelete).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Confirm delete' }));
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('flags an overdue follow-up', () => {
    render(<ApplicationCard application={{ ...base, followUpDate: '2020-01-01' }} onMove={() => {}} onEdit={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('Follow up now')).toBeInTheDocument();
  });

  it('hides the stepper for closed applications and offers to reopen', () => {
    render(<ApplicationCard application={{ ...base, status: 'rejected' }} onMove={() => {}} onEdit={() => {}} onDelete={() => {}} />);
    expect(screen.queryByRole('list', { name: /stage for/i })).toBeNull();
    expect(screen.getByRole('button', { name: 'Reopen' })).toBeInTheDocument();
  });
});
