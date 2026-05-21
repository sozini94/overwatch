'use client';

import { useEffect, useState } from 'react';

const cache = new Map<string, string>();

export function useHeroImage(slug?: string) {
  const [imageUrl, setImageUrl] = useState<string | undefined>(() => (slug ? cache.get(slug) : undefined));
  const [isLoading, setIsLoading] = useState(Boolean(slug && !cache.has(slug)));

  useEffect(() => {
    if (!slug) {
      setImageUrl(undefined);
      setIsLoading(false);
      return;
    }

    const cached = cache.get(slug);
    if (cached) {
      setImageUrl(cached);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    fetch(`/api/heroes/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.portrait) {
          cache.set(slug, data.portrait);
          setImageUrl(data.portrait);
        } else {
          setImageUrl(undefined);
        }
      })
      .catch(() => {
        if (!cancelled) setImageUrl(undefined);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { imageUrl, isLoading };
}
