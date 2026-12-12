import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('Brownwest Originals App', () => {
  it('renders Director gallery with direct YouTube links in new tab', () => {
    renderAt('/');
    const directorNav = screen.getByRole('link', { name: 'director' });
    expect(directorNav).toHaveAttribute('aria-current', 'page');

    const firstBanner = screen.getByRole('link', {
      name: /Watch Karan Aujla "Sifar Safar" on YouTube/i,
    });
    expect(firstBanner).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=TU1HQnU_9ME',
    );
    expect(firstBanner).toHaveAttribute('target', '_blank');
    expect(firstBanner).toHaveAttribute('rel', 'noopener noreferrer');

    expect(
      screen.getByRole('link', {
        name: /Watch Arjan Dhillon "Counting Gems" on YouTube/i,
      }),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=XbsShkWWMV0');
  });

  it('renders Producer gallery sorted by date with director credits', () => {
    renderAt('/producer');
    expect(screen.getByRole('link', { name: 'producer' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      screen.getByText('"Said & Done" // Mani Mallhi'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('"Counting Gems" // Mani Mallhi'),
    ).toBeInTheDocument();
  });

  it('renders About page with agency and founders text', () => {
    renderAt('/about');
    expect(screen.getByRole('link', { name: 'about' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      screen.getByText(
        /Brownwest Originals is a Vancouver-based media agency specializing in video production, creative direction and artist branding\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Founded by brothers Qarn Mallhi and Mani Mallhi\./i),
    ).toBeInTheDocument();
  });

  it('renders Contact page with studio details and YouTube still link', () => {
    renderAt('/bio');
    expect(screen.getByRole('link', { name: 'contact' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      screen.getByRole('heading', { name: 'Brownwest Originals' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Collaborators include Karan Aujla, Arjan Dhillon, Amrinder Gill, Josh Brar, Rehaan Records, Brown Studios, Panj-aab Records\./i),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mani Mallhi' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Qarn Mallhi' })).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'brownwestmedia@gmail.com' }),
    ).toHaveAttribute('href', expect.stringContaining('mailto:brownwestmedia@gmail.com'));
    expect(
      screen.getByRole('link', { name: 'Watch One Call Away on YouTube' }),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=r8lVDl85qyE');
  });

  it('renders project route with YouTube poster redirect', () => {
    renderAt('/counting-gems');
    expect(
      screen.getByRole('heading', { name: 'Arjan Dhillon "Counting Gems"' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: /Watch Counting Gems by Arjan Dhillon on YouTube/i,
      }),
    ).toHaveAttribute('target', '_blank');
  });

  it('toggles mobile navigation drawer and closes on Escape', () => {
    renderAt('/');
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(document.body).toHaveClass('menu-open');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(document.body).not.toHaveClass('menu-open');
    expect(toggle).toHaveFocus();
  });
});
