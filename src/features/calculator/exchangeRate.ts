import type { UsdRate } from './types.ts';

export const fallbackUsdRate: UsdRate = {
  value: 46,
  currency: 'USD',
  effectiveDate: null,
  source: 'fallback',
  isFallback: true,
};

const nbuUrl =
  'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchangenew';
const kyivDate = new Intl.DateTimeFormat('uk-UA', {
  timeZone: 'Europe/Kyiv',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

export const fetchUsdRate = async (
  signal: AbortSignal,
  date = new Date(),
  timeoutMs = 2500,
): Promise<UsdRate> => {
  if (signal.aborted) return fallbackUsdRate;

  const effectiveDate = kyivDate.format(date);
  const [day, month, year] = effectiveDate.split('.');
  const url = `${nbuUrl}?valcode=USD&date=${year}${month}${day}&json`;
  const request = new AbortController();
  const timeout = setTimeout(() => request.abort(), timeoutMs);
  const cancel = () => request.abort();
  signal.addEventListener('abort', cancel, { once: true });

  try {
    const aborted = new Promise<UsdRate>((resolve) => {
      request.signal.addEventListener('abort', () => resolve(fallbackUsdRate), {
        once: true,
      });
    });
    const rate = fetch(url, {
      signal: request.signal,
      credentials: 'omit',
    }).then(async (response): Promise<UsdRate> => {
      if (!response.ok) return fallbackUsdRate;

      const payload: unknown = await response.json();
      if (!Array.isArray(payload)) return fallbackUsdRate;

      const entry: unknown = payload[0];
      if (
        payload.length !== 1 ||
        !entry ||
        typeof entry !== 'object' ||
        !('cc' in entry) ||
        entry.cc !== 'USD' ||
        !('exchangedate' in entry) ||
        entry.exchangedate !== effectiveDate ||
        !('rate' in entry) ||
        typeof entry.rate !== 'number' ||
        !Number.isFinite(entry.rate) ||
        entry.rate <= 0
      ) {
        return fallbackUsdRate;
      }

      return {
        value: entry.rate,
        currency: 'USD',
        effectiveDate: `${year}-${month}-${day}`,
        source: 'nbu',
        isFallback: false,
      };
    });

    return await Promise.race([rate, aborted]);
  } catch {
    return fallbackUsdRate;
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener('abort', cancel);
  }
};
