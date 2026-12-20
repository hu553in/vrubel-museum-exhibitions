import * as DialogPrimitive from '@radix-ui/react-dialog';
import { type ReactNode, type RefObject, useId } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
  description?: string;
  panelClassName: string;
  overlayClassName: string;
  container?: Element | DocumentFragment | null;
  labelledBy?: string;
  describedBy?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

function Dialog(props: Props) {
  const {
    open,
    onClose,
    children,
    title,
    description,
    panelClassName,
    overlayClassName,
    container,
    labelledBy,
    describedBy,
    initialFocusRef,
  } = props;
  const hiddenTitleId = useId();
  const hasLabelledBy = labelledBy !== undefined && labelledBy !== '';
  const hasDescribedBy = describedBy !== undefined && describedBy !== '';
  const hasDescription = description !== undefined && description !== '';
  const dialogLabelledBy = hasLabelledBy ? labelledBy : hiddenTitleId;

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={nextOpen => {
        if (!nextOpen) {
          onClose();
        }
      }}
    >
      <DialogPrimitive.Portal container={container}>
        <DialogPrimitive.Overlay className={overlayClassName} />
        <DialogPrimitive.Content
          asChild
          aria-labelledby={dialogLabelledBy}
          aria-describedby={hasDescribedBy ? describedBy : undefined}
          onOpenAutoFocus={event => {
            if (!initialFocusRef?.current) {
              return;
            }

            event.preventDefault();
            initialFocusRef.current.focus();
          }}
        >
          <aside className={panelClassName}>
            <DialogPrimitive.Title
              className='srOnly'
              {...(hasLabelledBy ? {} : { id: hiddenTitleId })}
            >
              {title}
            </DialogPrimitive.Title>
            {hasDescription && !hasDescribedBy ? (
              <DialogPrimitive.Description className='srOnly'>
                {description}
              </DialogPrimitive.Description>
            ) : null}
            {children}
          </aside>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export default Dialog;
