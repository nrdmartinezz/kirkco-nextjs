'use client';

import { useEffect, useState } from 'react';

export function useFormToken(formType: string, active: boolean) {
  const [token, setToken] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const requestId = active ? formType : '';
  const [loadedId, setLoadedId] = useState(requestId);

  if (loadedId !== requestId) {
    setLoadedId(requestId);
    setFailure(null);
  }

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    fetch(`/api/form-token?form=${encodeURIComponent(formType)}`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = (await response.json().catch(() => null)) as { token?: string; message?: string } | null;
        if (cancelled) return;
        if (!response.ok || typeof payload?.token !== 'string' || !payload.token) {
          setToken('');
          setFailure(payload?.message ?? 'Refresh the page and try again.');
          return;
        }
        setToken(payload.token);
        setFailure(null);
      })
      .catch(() => {
        if (!cancelled) {
          setToken('');
          setFailure('Refresh the page and try again.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [active, formType]);

  return { token, failure };
}

export function formTokenError(token: string | null, failure: string | null) {
  if (token === null) return 'Please wait a moment and try again.';
  if (!token) return failure ?? 'Refresh the page and try again.';
  return null;
}
