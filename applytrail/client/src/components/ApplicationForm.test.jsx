import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import ApplicationForm, { validate } from './ApplicationForm.jsx';

describe('validate', () => {
  it('requires company and role, and a proper link', () => {
    const errors = validate({ company: ' ', role: '', jobUrl: 'abc', appliedDate: '', followUpDate: '' });
    expect(Object.keys(errors)).toEqual(['company', 'role', 'jobUrl']);
  });
  it('rejects a follow-up before the applied date', () => {
    expect(validate({ company: 'A', role: 'B', jobUrl: '', appliedDate: '2026-02-10', followUpDate: '2026-02-01' }).followUpDate).toBeTruthy();
  });
});

describe('ApplicationForm', () => {
  it('blocks submit and shows errors when required fields are empty', async () => {
    const onSubmit = vi.fn();
    render(<ApplicationForm initial={null} onSubmit={onSubmit} onClose={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: 'Save application' }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Enter the company name')).toBeInTheDocument();
  });

  it('submits valid values and closes', async () => {
    const onSubmit = vi.fn().mockResolvedValue();
    const onClose = vi.fn();
    render(<ApplicationForm initial={null} onSubmit={onSubmit} onClose={onClose} />);
    await userEvent.type(screen.getByLabelText('Company'), 'Frigga Cloud');
    await userEvent.type(screen.getByLabelText('Role'), 'Developer Intern');
    await userEvent.click(screen.getByRole('button', { name: 'Save application' }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ company: 'Frigga Cloud', role: 'Developer Intern' }));
    expect(onClose).toHaveBeenCalled();
  });

  it('shows the server error and stays open when saving fails', async () => {
    const onClose = vi.fn();
    render(<ApplicationForm initial={{ _id: '1', company: 'A', role: 'B', status: 'applied' }} onSubmit={vi.fn().mockRejectedValue(new Error('Application not found'))} onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: 'Save application' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Application not found');
    expect(onClose).not.toHaveBeenCalled();
  });
});
