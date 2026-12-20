// oxlint-disable-next-line import/no-unassigned-import -- Registers jest-dom matchers.
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'bun:test';

import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
  document.body.style.overflow = '';
});
