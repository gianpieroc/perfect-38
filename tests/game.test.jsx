import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';

async function draftEleven(user) {
  for (let i = 0; i < 11; i += 1) {
    await user.click(screen.getByRole('button', { name: 'Spin' }));
    const player = screen.getAllByRole('button').find((b) => b.className.includes('cand') && !b.disabled);
    await user.click(player);
    const spot = document.querySelector('.slot.avail');
    expect(spot).not.toBeNull();
    await user.click(spot);
  }
}

describe('Perfect 38', () => {
  it('shows the start screen with both modes', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /38.0/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Play Classic/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Play Blind/ })).toBeInTheDocument();
  });

  it('shows ratings in Classic and hides them in Blind', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole('button', { name: /Play Classic/ }));
    await user.click(screen.getByRole('button', { name: 'Spin' }));
    expect(document.querySelector('.cand .ovr:not(.hidden)')).not.toBeNull();
    unmount();

    render(<App />);
    await user.click(screen.getByRole('button', { name: /Play Blind/ }));
    await user.click(screen.getByRole('button', { name: 'Spin' }));
    expect(document.querySelector('.cand .ovr:not(.hidden)')).toBeNull();
    expect(document.querySelector('.cand .ovr.hidden')).not.toBeNull();
  });

  it('uses up each reroll once', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Play Classic/ }));
    await user.click(screen.getByRole('button', { name: 'Spin' }));
    await user.click(screen.getByRole('button', { name: /Reroll club/ }));
    expect(screen.getByRole('button', { name: /Reroll club \(0\)/ })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: /Reroll decade/ }));
    expect(screen.getByRole('button', { name: /Reroll decade \(0\)/ })).toBeDisabled();
  });

  it('plays a whole draft and season, then lets you go again', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Play Classic/ }));
    await draftEleven(user);

    expect(await screen.findByRole('button', { name: 'Draft again' })).toBeInTheDocument();
    expect(document.querySelectorAll('.tiles li.w, .tiles li.d, .tiles li.l')).toHaveLength(38);
    expect(document.querySelectorAll('.xi li')).toHaveLength(11);
    const record = document.querySelector('.record').textContent;
    expect(record).toMatch(/^\d+\u2013\d+\u2013\d+/);

    await user.click(screen.getByRole('button', { name: 'Draft again' }));
    expect(screen.getByText(/Pick/)).toBeInTheDocument();
    expect(document.querySelectorAll('.slot.filled')).toHaveLength(0);
  });

  it('saves the best season and shows it on the start screen', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Play Classic/ }));
    await draftEleven(user);
    await screen.findByRole('button', { name: 'Draft again' });
    await user.click(within(document.querySelector('.bar')).getByRole('button', { name: 'Home' }));
    expect(screen.getByText(/^Best \d+/)).toBeInTheDocument();
  });

  it('never shows a raw unicode escape on the result screen', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Play Classic/ }));
    await draftEleven(user);
    await screen.findByRole('button', { name: 'Draft again' });
    expect(document.body.textContent).not.toMatch(/\\u[0-9a-f]{4}/i);
    expect(screen.getByText(/for . against/)).toBeInTheDocument();
  });
});
