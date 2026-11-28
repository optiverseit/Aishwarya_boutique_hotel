export type TranslationLang = 'en' | 'ne';

export interface TranslationResult {
  translatedText: string;
  provider: 'google-cloud' | 'google-gtx' | 'mymemory' | 'cache' | 'original';
}

const CACHE_STORAGE_KEY = 'abh_en_ne_translations_v1';
const memoryCache = new Map<string, string>();

function makeCacheKey(text: string, from: TranslationLang, to: TranslationLang): string {
  return `${from}:${to}:${text.trim()}`;
}

function readPersistentCache(): Record<string, string> {
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function writePersistentCache(key: string, value: string): void {
  memoryCache.set(key, value);
  try {
    const current = readPersistentCache();
    const entries = Object.entries(current);
    // Bound stored entries to keep localStorage lightweight
    if (entries.length > 200) {
      const trimmed = Object.fromEntries(entries.slice(-150));
      trimmed[key] = value;
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(trimmed));
      return;
    }
    current[key] = value;
    localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
}

async function translateViaGoogleCloud(
  text: string,
  from: TranslationLang,
  to: TranslationLang,
  apiKey: string
): Promise<string | null> {
  const res = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        q: text,
        source: from,
        target: to,
        format: 'text',
      }),
    }
  );
  if (!res.ok) return null;
  const json = (await res.json()) as {
    data?: { translations?: Array<{ translatedText?: string }> };
  };
  return json.data?.translations?.[0]?.translatedText?.trim() || null;
}

async function translateViaGoogleGtx(
  text: string,
  from: TranslationLang,
  to: TranslationLang
): Promise<string | null> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const json = (await res.json()) as unknown;
  if (!Array.isArray(json) || !Array.isArray(json[0])) return null;

  const segments = (json[0] as unknown[])
    .map((item) => (Array.isArray(item) && typeof item[0] === 'string' ? item[0] : ''))
    .join('');

  return segments.trim() || null;
}

async function translateViaMyMemory(
  text: string,
  from: TranslationLang,
  to: TranslationLang
): Promise<string | null> {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const json = (await res.json()) as {
    responseStatus?: number;
    responseData?: { translatedText?: string };
  };
  if (json.responseStatus !== 200) return null;
  return json.responseData?.translatedText?.trim() || null;
}

/**
 * Translates text automatically via API (Google Cloud Translation v2 if configured,
 * falling back cleanly to live Google GTX and MyMemory APIs) with persistent caching.
 */
export async function translateText(
  text: string,
  from: TranslationLang = 'en',
  to: TranslationLang = 'ne'
): Promise<TranslationResult> {
  const clean = text.trim();
  if (!clean || from === to) {
    return { translatedText: text, provider: 'original' };
  }

  const cacheKey = makeCacheKey(clean, from, to);
  const memHit = memoryCache.get(cacheKey);
  if (memHit) {
    return { translatedText: memHit, provider: 'cache' };
  }

  const persistent = readPersistentCache();
  if (persistent[cacheKey]) {
    memoryCache.set(cacheKey, persistent[cacheKey]);
    return { translatedText: persistent[cacheKey], provider: 'cache' };
  }

  const cloudApiKey = import.meta.env.VITE_GOOGLE_TRANSLATE_API_KEY as string | undefined;
  if (cloudApiKey && cloudApiKey.trim()) {
    try {
      const cloudResult = await translateViaGoogleCloud(clean, from, to, cloudApiKey.trim());
      if (cloudResult) {
        writePersistentCache(cacheKey, cloudResult);
        return { translatedText: cloudResult, provider: 'google-cloud' };
      }
    } catch {
      // Continue to fallback providers
    }
  }

  try {
    const gtxResult = await translateViaGoogleGtx(clean, from, to);
    if (gtxResult) {
      writePersistentCache(cacheKey, gtxResult);
      return { translatedText: gtxResult, provider: 'google-gtx' };
    }
  } catch {
    // Continue to MyMemory fallback
  }

  try {
    const myMemoryResult = await translateViaMyMemory(clean, from, to);
    if (myMemoryResult) {
      writePersistentCache(cacheKey, myMemoryResult);
      return { translatedText: myMemoryResult, provider: 'mymemory' };
    }
  } catch {
    // Fall back gracefully to source text
  }

  return { translatedText: text, provider: 'original' };
}

export async function translateFaqListToNepali(
  faqs: Array<{ q: string; a: string }>
): Promise<Array<{ q: string; a: string }>> {
  return Promise.all(
    faqs.map(async (item) => {
      const [qRes, aRes] = await Promise.all([
        translateText(item.q, 'en', 'ne'),
        translateText(item.a, 'en', 'ne'),
      ]);
      return {
        q: qRes.translatedText,
        a: aRes.translatedText,
      };
    })
  );
}
