import { describe, it, expect } from 'vitest';
import reducer, {
  setDensity, setCardLayout, setSort,
  openUploadModal, closeUploadModal,
} from './reducer';

describe('ui slice', () => {
  const initial = {
    density: 'sparse',
    cardLayout: 'metadata',
    sort: 'date added',
    uploadModalOpen: false,
  };

  it('should return initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initial);
  });

  it('setDensity', () => {
    const state = reducer(initial, setDensity('dense'));
    expect(state.density).toBe('dense');
  });

  it('setCardLayout', () => {
    const state = reducer(initial, setCardLayout('overlay'));
    expect(state.cardLayout).toBe('overlay');
  });

  it('setSort', () => {
    const state = reducer(initial, setSort('name (a→z)'));
    expect(state.sort).toBe('name (a→z)');
  });

  it('openUploadModal', () => {
    const state = reducer(initial, openUploadModal());
    expect(state.uploadModalOpen).toBe(true);
  });

  it('closeUploadModal', () => {
    const open = { ...initial, uploadModalOpen: true };
    const state = reducer(open, closeUploadModal());
    expect(state.uploadModalOpen).toBe(false);
  });
});
