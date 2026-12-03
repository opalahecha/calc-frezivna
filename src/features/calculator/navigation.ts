import type { MouseEvent } from 'react';

export const getParentOrigin = () =>
  document.referrer
    ? new URL(document.referrer).origin
    : 'https://frezivna.com';

export const scrollToSection = (sectionId: string) => {
  const target = document.getElementById(sectionId);

  if (!target) {
    return null;
  }

  if (window.parent !== window) {
    const offset = Math.max(
      0,
      Math.ceil(target.getBoundingClientRect().top + window.scrollY),
    );

    window.parent.postMessage(
      { type: 'frezivna:scroll-to-summary', offset },
      getParentOrigin(),
    );
    return target;
  }

  target.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
  });

  return target;
};

export const scrollToPath = () => scrollToSection('my-path');

export const handleSectionLink = (event: MouseEvent<HTMLAnchorElement>) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const sectionId = event.currentTarget.hash.slice(1);
  const target =
    sectionId === 'my-path' ? scrollToPath() : scrollToSection(sectionId);

  if (target) {
    event.preventDefault();
    target.focus({ preventScroll: true });
  }
};
