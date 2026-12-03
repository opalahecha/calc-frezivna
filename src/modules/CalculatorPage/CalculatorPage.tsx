import { Button } from '../../components/Button/Button';
import { Hero } from '../../components/Hero/Hero';
import { ChevronIcon } from '../../components/iconsSVG';
import { PathSummary } from '../../components/PathSummary/PathSummary';
import { SelectionNotice } from '../../components/SelectionNotice/SelectionNotice';
import { StageSection } from '../../components/StageSection/StageSection';
import { TariffCarousel } from '../../components/TariffCarousel/TariffCarousel';
import { requestContact } from '../../features/calculator/contact';
import { stages } from '../../features/calculator/data';
import { handleSectionLink } from '../../features/calculator/navigation';
import { teamDescription } from '../../features/calculator/pageContent';
import { getTotals } from '../../features/calculator/pricing';
import type { ContactIntent } from '../../features/calculator/types';
import { useCalculator } from '../../features/calculator/useCalculator';
import { useUsdRate } from '../../features/calculator/useUsdRate';

import styles from './CalculatorPage.module.scss';

export const CalculatorPage = () => {
  const calculator = useCalculator();
  const { rate, lockDisplayedRate } = useUsdRate();
  const calculation = getTotals(calculator.selectedItems, rate);

  const handleContact = (intent: ContactIntent) => {
    lockDisplayedRate();
    requestContact(intent, calculation);
  };

  return (
    <main className={styles.calculator} aria-label="Конструктор шляху FREZIVNA">
      <Hero />

      <div className={styles.calculator__offers}>
        <TariffCarousel
          rate={rate}
          selectedTariffId={calculator.selectedTariffId}
          onSelect={calculator.handleSelectTariff}
        />
        <a
          className={styles.calculator__build}
          href="#build"
          onClick={handleSectionLink}
        >
          <span>
            <strong>Або збери своє наповнення самостійно</strong>
            <span>
              Обери лише ті блоки, які потрібні саме тобі, і одразу побач суму.
            </span>
          </span>
          <span className={styles.calculator__arrow}>
            <ChevronIcon size={20} />
          </span>
        </a>
      </div>

      <section
        id="build"
        className={styles.calculator__catalog}
        aria-label="Конструктор послуг"
        tabIndex={-1}
      >
        <div className={styles['calculator__catalog-actions']}>
          <Button
            size="small"
            variant="outline"
            href="#my-path"
            onClick={handleSectionLink}
          >
            Мій шлях
          </Button>
        </div>
        {stages.map((stage) => (
          <StageSection
            key={stage.id}
            rate={rate}
            stage={stage}
            selectedIds={calculator.selectedIds}
            onSelect={calculator.handleSelect}
          />
        ))}
      </section>

      {teamDescription && (
        <section
          className={styles.calculator__team}
          aria-labelledby="team-title"
        >
          <h2 id="team-title">Хто з тобою працює</h2>
          <p>{teamDescription}</p>
        </section>
      )}

      <PathSummary
        items={calculation.items}
        totals={calculation.totals}
        onRemove={calculator.handleRemove}
        onClear={calculator.handleClear}
        onRequest={() => handleContact('order')}
        onConsultation={() => handleContact('consultation')}
      />

      <aside
        className={styles.calculator__notes}
        aria-label="Вартість і терміни"
      >
        <span className={styles['calculator__info-icon']} aria-hidden="true">
          i
        </span>
        <div>
          <p>
            <strong>Ціни на сторінці орієнтовні.</strong> Остаточна вартість
            залежить від обсягу робіт і визначається після консультації та
            індивідуального прорахунку.
          </p>
          <p>
            Терміни вказані за звичайного завантаження команди. Точні терміни
            твого проєкту уточнить менеджерка.
          </p>
        </div>
      </aside>
      <SelectionNotice
        notice={calculator.notice}
        onDismiss={calculator.dismissNotice}
      />
    </main>
  );
};
