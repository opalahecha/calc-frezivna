import { useEffect, useRef, useState } from 'react';

import { fallbackUsdRate, fetchUsdRate } from './exchangeRate';
import type { UsdRate } from './types';

export const useUsdRate = () => {
  const [settledRate, setSettledRate] = useState<UsdRate>();
  const pendingRequest = useRef<AbortController | null>(null);

  useEffect(() => {
    const request = new AbortController();
    pendingRequest.current = request;

    // Defer the request until after mount and let StrictMode cancel its first setup.
    const start = window.setTimeout(() => {
      void fetchUsdRate(request.signal).then((rate) => {
        if (!request.signal.aborted) setSettledRate(rate);
      });
    }, 0);

    return () => {
      window.clearTimeout(start);
      request.abort();
      pendingRequest.current = null;
    };
  }, []);

  const lockDisplayedRate = () => {
    if (settledRate) return;
    pendingRequest.current?.abort();
    setSettledRate(fallbackUsdRate);
  };

  return { rate: settledRate ?? fallbackUsdRate, lockDisplayedRate };
};
