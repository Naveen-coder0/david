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
  it('renders Home gallery with top statement, nav links, and YouTube banners', () => {
    renderAt('/');
    const homeNav = screen.getByRole('link', { name: 'HOME' });
    expect(homeNav).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'ABOUT' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'director' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'producer' })).not.toBeInTheDocument();

    expect(
      screen.getByText(/The biggest creative agency in Punjabi music\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Over 3\.2 billion views on YouTube\./i),
    ).toBeInTheDocument();

    const firstBanner = screen.getByRole('link', {
      name: /Watch Arjan Dhillon & Qarn Mallhi "Said & Done" on YouTube/i,
    });
    expect(firstBanner).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=mD_IvsomgLc',
    );
    expect(firstBanner).toHaveAttribute('target', '_blank');
    expect(firstBanner).toHaveAttribute('rel', 'noopener noreferrer');

    expect(
      screen.getByRole('link', {
        name: /Watch Karan Aujla "Top Fella" on YouTube/i,
      }),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=V1aGtu68hC4');

    expect(
      screen.getByRole('link', {
        name: /Watch Diljit Dosanjh "Coachella Story" on YouTube/i,
      }),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=-JCf5fIVRNA');
    expect(
      screen.getByRole('link', {
        name: /Watch Karan Aujla "Fallin Apart" on YouTube/i,
      }),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=VbOgch_i3qg');
    expect(
      screen.getByRole('link', {
        name: /Watch Karan Aujla "Who They" on YouTube/i,
      }),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=wBw6Leb5F2U');
  });

  it('redirects legacy /producer route to Home', () => {
    renderAt('/producer');
    expect(screen.getByRole('link', { name: 'HOME' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('renders About page with agency, collaborators, Instagram, and Gmail', () => {
    renderAt('/about');
    expect(screen.getByRole('link', { name: 'ABOUT' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.queryByRole('link', { name: 'contact' })).not.toBeInTheDocument();
    expect(
      screen.getByText(
        /Brownwest Originals is a Vancouver-based media agency specializing in video production, creative direction and artist branding\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Founded by brothers Qarn Mallhi and Mani Mallhi\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/The biggest creative agency in Punjabi music\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Over 3\.2 billion views on YouTube\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Diljit Dosanjh · Karan Aujla · Arjan Dhillon · Nimrat Khaira · Amrinder Gill/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Spotify · Stake · Billboard · Rolling Loud · Live Nation/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Instagram.com/BrownwestOriginals' }),
    ).toHaveAttribute('href', 'https://www.instagram.com/BrownwestOriginals/');
    expect(
      screen.getByRole('link', { name: 'brownwestmedia@gmail.com' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:brownwestmedia@gmail.com'),
    );
  });

  it('redirects legacy /bio route to About', () => {
    renderAt('/bio');
    expect(screen.getByRole('link', { name: 'ABOUT' })).toHaveAttribute(
      'aria-current',
      'page',
    );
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
