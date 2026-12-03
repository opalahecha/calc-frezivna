import { useCallback, useLayoutEffect, useRef, useState } from 'react';

import { tariffs } from '../../features/calculator/tariffs';
import type { Tariff } from '../../features/calculator/tariffs';
import type { UsdRate } from '../../features/calculator/types';
import { Button } from '../Button/Button';
import { ChevronIcon } from '../iconsSVG';
import { TariffCard } from './TariffCard';

import styles from './TariffCarousel.module.scss';

interface Props {
  selectedTariffId?: Tariff['id'];
  rate: UsdRate;
  onSelect: (tariff: Tariff) => void;
}

export const TariffCarousel = ({ selectedTariffId, rate, onSelect }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);
  const [scrollEdges, setScrollEdges] = useState({ start: true, end: false });

  const updateTrack = useCallback(() => {
    const track = trackRef.current;
    const viewport = track?.parentElement;
    if (!track || !viewport) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const start = track.scrollLeft < 2;
    const end = maxScroll - track.scrollLeft < 2;

    setScrollEdges((previous) =>
      previous.start === start && previous.end === end
        ? previous
        : { start, end },
    );

    const trackStyle = getComputedStyle(track);
    if (maxScroll <= 0 || trackStyle.overflowX !== 'auto') {
      viewport.removeAttribute('data-measured');
      viewport.style.removeProperty('--tariff-visible-height');
      return;
    }

    // Any partly visible card must fit, including while a swipe is in progress.
    const bounds = track.getBoundingClientRect();
    let bottom = bounds.top;
    for (const card of track.children) {
      const cardBounds = card.getBoundingClientRect();
      if (cardBounds.left < bounds.right && cardBounds.right > bounds.left) {
        bottom = Math.max(bottom, cardBounds.bottom);
      }
    }
    if (bottom === bounds.top) return;

    const height =
      Math.ceil(bottom - bounds.top + parseFloat(trackStyle.paddingBottom)) +
      'px';
    if (viewport.style.getPropertyValue('--tariff-visible-height') !== height) {
      viewport.style.setProperty('--tariff-visible-height', height);
    }
    viewport.toggleAttribute('data-measured', true);
  }, []);

  const scheduleTrackUpdate = useCallback(() => {
    if (scrollFrame.current !== null) return;
    scrollFrame.current = window.requestAnimationFrame(() => {
      scrollFrame.current = null;
      updateTrack();
    });
  }, [updateTrack]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(updateTrack);
    observer.observe(track);
    for (const card of track.children) {
      observer.observe(card, { box: 'border-box' });
    }
    updateTrack();

    return () => {
      observer.disconnect();
      if (scrollFrame.current !== null) {
        window.cancelAnimationFrame(scrollFrame.current);
        scrollFrame.current = null;
      }
    };
  }, [updateTrack]);

  const move = (direction: 'previous' | 'next') => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild;
    if (!track || !firstCard) return;

    const firstLeft = firstCard.getBoundingClientRect().left;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const stops = Array.from(track.children, (card) =>
      Math.min(card.getBoundingClientRect().left - firstLeft, maxScroll),
    );
    const position = track.scrollLeft;
    const destination =
      direction === 'next'
        ? stops.find((stop) => stop > position + 2)
        : stops.filter((stop) => stop < position - 2).at(-1);

    if (destination !== undefined) track.scrollTo({ left: destination });
  };

  return (
    <section
      id="tariffs"
      className={styles.tariffs}
      aria-labelledby="tariffs-title"
      tabIndex={-1}
    >
      <p className={styles.tariffs__eyebrow}>Найвигідніша пропозиція</p>
      <h2 id="tariffs-title" className={styles.tariffs__title}>
        Онлайн-школа під ключ
      </h2>
      <p className={styles.tariffs__description}>
        Експертам, які хочуть отримати повноцінну онлайн-школу, а всі технічні
        налаштування віддати професійній команді. Від ідеї до запуску школи.
      </p>

      <div className={styles.tariffs__controls}>
        <Button
          size="icon"
          variant="outline"
          aria-label="Попередній тариф"
          aria-controls="tariff-track"
          aria-disabled={scrollEdges.start}
          onClick={() => move('previous')}
        >
          <ChevronIcon direction="left" className={styles.tariffs__icon} />
        </Button>
        <Button
          size="icon"
          variant="outline"
          aria-label="Наступний тариф"
          aria-controls="tariff-track"
          aria-disabled={scrollEdges.end}
          onClick={() => move('next')}
        >
          <ChevronIcon direction="right" className={styles.tariffs__icon} />
        </Button>
      </div>

      <div className={styles.tariffs__viewport}>
        <div
          id="tariff-track"
          ref={trackRef}
          className={styles.tariffs__track}
          onScroll={scheduleTrackUpdate}
        >
          {tariffs.map((tariff) => (
            <TariffCard
              key={tariff.id}
              tariff={tariff}
              rate={rate}
              isSelected={selectedTariffId === tariff.id}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
