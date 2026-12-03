import { useCallback, useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

import {
  getParentOrigin,
  handleSectionLink,
  scrollToPath,
} from '../../features/calculator/navigation';

interface Props {
  notice?: { text: string };
  onDismiss: () => void;
}

export const SelectionNotice = ({ notice, onDismiss }: Props) => {
  const embedded = window.parent !== window;
  const element = useRef<HTMLDivElement>(null);
  const timeout = useRef<number | undefined>(undefined);

  const scheduleDismiss = useCallback(() => {
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => {
      if (!element.current?.matches(':hover, :focus-within')) onDismiss();
    }, 6000);
  }, [onDismiss]);

  useEffect(() => {
    if (embedded) {
      window.parent.postMessage(
        { type: 'frezivna:selection-notice', text: notice?.text ?? '' },
        getParentOrigin(),
      );
    } else if (notice) {
      scheduleDismiss();
    }
    return () => window.clearTimeout(timeout.current);
  }, [embedded, notice, scheduleDismiss]);

  useEffect(() => {
    if (!embedded) return;
    const parentOrigin = getParentOrigin();
    const handleParentNavigation = (event: MessageEvent) => {
      if (
        event.source === window.parent &&
        event.origin === parentOrigin &&
        event.data?.type === 'frezivna:notice-go-to-path'
      ) {
        scrollToPath()?.focus({ preventScroll: true });
        onDismiss();
      }
    };
    window.addEventListener('message', handleParentNavigation);
    return () => window.removeEventListener('message', handleParentNavigation);
  }, [embedded, onDismiss]);

  const followLink = (event: MouseEvent<HTMLAnchorElement>) => {
    handleSectionLink(event);
    if (event.defaultPrevented) onDismiss();
  };

  if (embedded || !notice) return null;

  return (
    <div
      ref={element}
      className="frezivna-selection-notice"
      onPointerLeave={scheduleDismiss}
      onBlur={scheduleDismiss}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onDismiss();
      }}
    >
      <span aria-hidden="true">✓</span>
      <span role="status">{notice.text}</span>
      <a href="#my-path" onClick={followLink}>
        Мій шлях
      </a>
    </div>
  );
};
