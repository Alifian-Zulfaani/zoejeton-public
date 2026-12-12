import { useState, useEffect } from 'react';
import { parse } from 'yaml';

let cachedTemplates = null;
let inflightPromise = null;

async function fetchTemplates() {
  if (cachedTemplates) return cachedTemplates;
  if (!inflightPromise) {
    inflightPromise = fetch('/data/templates.yml')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load templates (${res.status})`);
        }
        return res.text();
      })
      .then((text) => {
        const data = parse(text);
        cachedTemplates = Array.isArray(data?.templates) ? data.templates : [];
        return cachedTemplates;
      })
      .catch((err) => {
        inflightPromise = null;
        throw err;
      });
  }
  return inflightPromise;
}

/**
 * Loads wedding templates from /data/templates.yml with in-memory caching.
 */
export function useTemplates() {
  const [templates, setTemplates] = useState(() => cachedTemplates ?? []);
  const [loading, setLoading] = useState(() => cachedTemplates === null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedTemplates !== null) return;

    let isMounted = true;
    fetchTemplates()
      .then((list) => {
        if (!isMounted) return;
        setTemplates(list);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error('Error loading templates:', err);
        setError(err);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { templates, loading, error };
}
