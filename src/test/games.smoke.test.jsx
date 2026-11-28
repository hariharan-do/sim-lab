import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import GamePage from '../pages/GamePage';
import { games } from '../data/games';
import { CUSTOM_GAMES, GAME_CONFIGS } from '../games';
import { ENGINES } from '../engines';

const playableGames = games.filter((game) => game.playable);

afterEach(cleanup);

function getContent(config) {
  if (!config) return [];
  return config.items || config.steps || config.blocks || config.challenges || config.cases || [];
}

function getExplanation(item, collectionName) {
  if (collectionName === 'cases') {
    return (item.lines || []).every((line) =>
      isNonEmpty(line.isProblem ? line.reason : line.safeNote)
    );
  }
  return isNonEmpty(item.explanation || item.detail || item.hint || item.reason);
}

function isNonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function collectEmptyStrings(value, path = 'item') {
  if (typeof value === 'string') return value.trim() ? [] : [path];
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) => collectEmptyStrings(entry, `${path}[${index}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entry]) =>
      collectEmptyStrings(entry, `${path}.${key}`)
    );
  }
  return [];
}

describe('Sim Lab playable game smoke tests', () => {
  it('has no duplicate playable game ids', () => {
    const ids = playableGames.map((game) => game.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe.each(playableGames)('$id', (game) => {
    it('has a registered game component and config', () => {
      const hasEngineConfig = Boolean(ENGINES[game.engine] && GAME_CONFIGS[game.id]);
      const hasCustomComponent = Boolean(CUSTOM_GAMES[game.id]);

      expect(hasEngineConfig || hasCustomComponent).toBe(true);
    });

    it('renders at /game/:id without throwing', () => {
      render(
        <MemoryRouter initialEntries={[`/game/${game.id}`]}>
          <Routes>
            <Route path="/game/:id" element={<GamePage />} />
          </Routes>
        </MemoryRouter>
      );

      expect(screen.getAllByRole('heading', { name: game.title }).length).toBeGreaterThan(0);
    });

    it('has a complete, non-empty game config', () => {
      const config = GAME_CONFIGS[game.id];
      const collectionName = config
        ? ['items', 'steps', 'blocks', 'challenges', 'cases'].find((name) =>
            Array.isArray(config[name])
          )
        : undefined;
      const content = getContent(config);
      const ids = content.map((item) => item.id).filter(Boolean);
      const issues = [];

      if (!config) issues.push('missing config');
      if (!isNonEmpty(config?.title)) issues.push('missing config title');
      if (!isNonEmpty(config?.instructions)) issues.push('missing instructions');
      if (content.length < 6) issues.push(`has ${content.length} items/rounds; needs 6`);
      if (new Set(ids).size !== ids.length) issues.push('duplicate item ids');
      if (content.some((item) => collectEmptyStrings(item).length > 0)) {
        issues.push('contains empty strings in items');
      }
      if (
        content.some((item) => !getExplanation(item, collectionName))
      ) {
        issues.push('has an item/answer without a non-empty explanation');
      }
      if (collectionName === 'cases') {
        content.forEach((round) => {
          const lineIds = (round.lines || []).map((line) => line.id);
          if (new Set(lineIds).size !== lineIds.length) {
            issues.push(`duplicate answer ids in round "${round.title}"`);
          }
        });
      }

      expect(issues, `${game.id}: ${issues.join(', ')}`).toEqual([]);
    });
  });
});
