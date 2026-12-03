import {
  niches,
  supportTelegramUrl,
} from '../../features/calculator/pageContent';
import { handleSectionLink } from '../../features/calculator/navigation';
import { Button } from '../Button/Button';

import styles from './Hero.module.scss';

export const Hero = () => (
  <section className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.hero__intro}>
      <h1 id="hero-title" className={styles.hero__title}>
        Система росту експертів
      </h1>
      <p className={styles.hero__subtitle}>
        Від ідеї до власного онлайн-продукту
      </p>
      <p className={styles.hero__description}>
        Збери свій шлях із готових блоків або обери онлайн-школу під ключ. Внизу
        одразу побачиш свій план і суму.
      </p>
      <div className={styles.hero__actions}>
        <Button href="#tariffs" uppercase onClick={handleSectionLink}>
          Онлайн-школа під ключ
        </Button>
        <Button
          href="#build"
          variant="light"
          uppercase
          onClick={handleSectionLink}
        >
          Зібрати свій шлях
        </Button>
      </div>
    </div>

    <section className={styles.hero__niches} aria-labelledby="niches-title">
      <h2 id="niches-title" className={styles['hero__niches-title']}>
        З якими нішами ми працюємо
      </h2>
      <ul className={styles.hero__tags}>
        {niches.map((niche) => (
          <li key={niche} className={styles.hero__tag}>
            {niche}
          </li>
        ))}
      </ul>
      <p className={styles.hero__support}>
        Якщо ти хочеш навчати своєї справи, але твоєї ніші тут немає,{' '}
        <a href={supportTelegramUrl} target="_blank" rel="noopener noreferrer">
          напиши нам у Telegram <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  </section>
);
