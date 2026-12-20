import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';

import Dialog from './Dialog';

describe('Dialog', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="root"></div><div id="dialog-container"></div>';
  });

  it('renders into the provided container and forwards a11y labelling props', () => {
    const container = document.getElementById('dialog-container');

    render(
      <Dialog
        open
        onClose={vi.fn()}
        title='Fallback dialog title'
        description='Fallback dialog description'
        panelClassName='dialog-panel'
        overlayClassName='dialog-overlay'
        container={container}
        labelledBy='dialog-title'
        describedBy='dialog-description'
      >
        <h2 id='dialog-title'>Dialog title</h2>
        <p id='dialog-description'>Dialog description</p>
      </Dialog>
    );

    const dialog = screen.getByRole('dialog', { name: 'Dialog title' });

    expect(container).toContainElement(dialog);
    expect(dialog).toHaveAttribute('aria-describedby', 'dialog-description');
    expect(dialog).toHaveAccessibleDescription('Dialog description');
    expect(container?.querySelector('.dialog-overlay')).toBeInTheDocument();
    expect(container?.querySelector('.dialog-panel')).toBe(dialog);
  });

  it('calls onClose when the user dismisses the dialog with Escape', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    render(
      <Dialog
        open
        onClose={onClose}
        title='Dismissable dialog'
        description='Dismissable dialog description'
        panelClassName='dialog-panel'
        overlayClassName='dialog-overlay'
      >
        <div>Dialog body</div>
      </Dialog>
    );

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  it('moves focus to initialFocusRef when provided', async () => {
    const focusRef = createRef<HTMLButtonElement>();

    render(
      <Dialog
        open
        onClose={vi.fn()}
        title='Focusable dialog'
        description='Focusable dialog description'
        panelClassName='dialog-panel'
        overlayClassName='dialog-overlay'
        initialFocusRef={focusRef}
      >
        <button ref={focusRef} type='button'>
          Focus target
        </button>
      </Dialog>
    );

    await waitFor(() => {
      expect(focusRef.current).toHaveFocus();
    });
  });

  it('renders a hidden dialog title when provided', () => {
    render(
      <Dialog
        open
        onClose={vi.fn()}
        title='Hotspot video dialog'
        description='Hotspot video description'
        panelClassName='dialog-panel'
        overlayClassName='dialog-overlay'
      >
        <div>Dialog body</div>
      </Dialog>
    );

    expect(screen.getByText('Hotspot video dialog')).toHaveClass('srOnly');
    expect(screen.getByRole('dialog', { name: 'Hotspot video dialog' })).toBeInTheDocument();
    expect(screen.getByText('Hotspot video description')).toHaveClass('srOnly');
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription('Hotspot video description');
  });

  it('falls back to the hidden dialog title when labelledBy is empty', () => {
    render(
      <Dialog
        open
        onClose={vi.fn()}
        title='Fallback dialog title'
        panelClassName='dialog-panel'
        overlayClassName='dialog-overlay'
        labelledBy=''
      >
        <div>Dialog body</div>
      </Dialog>
    );

    const hiddenTitle = screen.getByText('Fallback dialog title');
    const dialog = screen.getByRole('dialog', { name: 'Fallback dialog title' });

    expect(hiddenTitle).toHaveClass('srOnly');
    expect(hiddenTitle.id).not.toBe('');
    expect(dialog).toHaveAttribute('aria-labelledby', hiddenTitle.id);
  });

  it('falls back to the hidden dialog description when describedBy is empty', () => {
    render(
      <Dialog
        open
        onClose={vi.fn()}
        title='Fallback dialog title'
        description='Fallback dialog description'
        panelClassName='dialog-panel'
        overlayClassName='dialog-overlay'
        describedBy=''
      >
        <div>Dialog body</div>
      </Dialog>
    );

    const hiddenDescription = screen.getByText('Fallback dialog description');
    const dialog = screen.getByRole('dialog');

    expect(hiddenDescription).toHaveClass('srOnly');
    expect(hiddenDescription.id).not.toBe('');
    expect(dialog).toHaveAttribute('aria-describedby', hiddenDescription.id);
    expect(dialog).toHaveAccessibleDescription('Fallback dialog description');
  });
});
