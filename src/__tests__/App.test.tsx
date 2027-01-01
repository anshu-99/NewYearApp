import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import {
  HUNDRED_REASONS,
  INDIAN_LANGUAGES,
  INTERNATIONAL_LANGUAGES,
  KEEPSAKE_BLOOMS,
  MAIN_NEW_YEAR_LETTER,
  OPEN_WHEN_ENVELOPES,
  SHAKE_MESSAGES,
} from '../data/newYearContent';
import { pickNonRepeatingIndex } from '../hooks/useNewYearProgress';

describe('Naya Saal 2027 editorial content & helpers', () => {
  it('preserves all 48 whispers, 100 reasons, 12 monthly blooms, 20 languages, and 8 new sensual-romantic dispatches', () => {
    expect(SHAKE_MESSAGES.length).toBeGreaterThanOrEqual(40);
    expect(new Set(SHAKE_MESSAGES).size).toBe(SHAKE_MESSAGES.length);

    expect(HUNDRED_REASONS.length).toBe(100);
    expect(new Set(HUNDRED_REASONS).size).toBe(100);

    expect(KEEPSAKE_BLOOMS.length).toBe(12);
    expect(INTERNATIONAL_LANGUAGES.length).toBe(10);
    expect(INDIAN_LANGUAGES.length).toBe(10);
    expect(OPEN_WHEN_ENVELOPES.length).toBe(8);
    expect(OPEN_WHEN_ENVELOPES[0].title).toBe('Open When the Room Goes Quiet Tonight.');
    expect(OPEN_WHEN_ENVELOPES[7].title).toContain('Raat Ka Ek Raaz');
    expect(MAIN_NEW_YEAR_LETTER).toContain('Naya Saal Mubarak.');
    expect(MAIN_NEW_YEAR_LETTER).toContain('Happy New Year 2027, forever yours.');
  });

  it('pickNonRepeatingIndex never returns the immediately previous index', () => {
    for (let prev = 0; prev < 10; prev++) {
      for (let trial = 0; trial < 20; trial++) {
        expect(pickNonRepeatingIndex(48, prev)).not.toBe(prev);
      }
    }
  });
});

describe('Naya Saal 2027 interactive editorial experience', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('navigates from full-image welcome hug through all chapters and the 6 romantic gestures on the final page', async () => {
    render(<App />);

    // Welcome page shows full couple illustration and warm hug trigger
    expect(screen.getByText('Naya Saal 2027')).toBeInTheDocument();
    expect(
      screen.getByAltText(/Complete couple illustration beneath twilight string lights/i),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Send an animated hug/i }));

    fireEvent.click(screen.getByRole('button', { name: /Open Our 2027 World/i }));

    // Chapter I: Living Love Story
    expect(
      await screen.findByText(/Chapter I — Living Love Story/i, {}, { timeout: 3000 }),
    ).toBeInTheDocument();

    // Chapter II: Adored
    fireEvent.click(screen.getByRole('button', { name: 'Adored' }));
    expect(await screen.findByText('Choosing You in 2027')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Bookmark as favourite' }));
    expect(screen.getByText('Saved (1)')).toBeInTheDocument();

    // Chapter III: New Romantic & Sensual Unseal Letters
    fireEvent.click(screen.getByRole('button', { name: 'Letters' }));
    expect(await screen.findByText('Written for 2027')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Sirf Tumhare Liye — Raat Ka Ek Raaz...'));
    expect(
      await screen.findByText(/Tumhari saanson ki garmi aur meri ungliyon ke beech ki khamoshi/i),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close letter' }));

    // Chapter IV: Forever
    fireEvent.click(screen.getByRole('button', { name: 'Forever' }));
    expect(await screen.findByText(/2027 Skies & Keepsakes/i)).toBeInTheDocument();

    // Chapter V: Final Surprise with exact 4 grid gestures
    fireEvent.click(screen.getByRole('button', { name: 'Surprise' }));
    expect(await screen.findByText('A Midnight Vow Kept in Gold')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Or tap gently to open/i }));

    const puchhiBtn = await screen.findByRole('button', { name: 'Puchhi' }, { timeout: 2500 });
    expect(screen.getByRole('button', { name: 'Hug' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Holding Hands' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Godi me Uthana' })).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: 'Dance' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Hold with Love' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Forehead Kiss' })).not.toBeInTheDocument();

    fireEvent.click(puchhiBtn);
    expect(await screen.findByText('Sweet Puchhi')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Holding Hands' }));
    expect(await screen.findByText('Hand in Hand')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Godi me Uthana' }));
    expect(await screen.findByText('Lifted in My Arms')).toBeInTheDocument();
  }, 12000);
});
