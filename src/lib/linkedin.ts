export interface LinkedInResult {
  jobDescription: string;
  source: 'scraped' | 'fallback-needed';
}

const BROWSER_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.5',
  'Cache-Control': 'no-cache',
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export async function scrapeLinkedIn(url: string): Promise<LinkedInResult> {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('linkedin.com')) {
      throw new Error('URL must be a LinkedIn job posting');
    }
  } catch {
    return { jobDescription: '', source: 'fallback-needed' };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(url, {
      headers: BROWSER_HEADERS,
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) return { jobDescription: '', source: 'fallback-needed' };

    const html = await res.text();

    // LinkedIn public job pages render description in several possible containers
    const patterns = [
      /<div[^>]*class="[^"]*description__text[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
      /<section[^>]*class="[^"]*show-more-less-html[^"]*"[^>]*>([\s\S]*?)<\/section>/i,
      /<div[^>]*class="[^"]*jobs-description[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
    ];

    for (const pattern of patterns) {
      const match = html.match(pattern);
      if (match) {
        const text = stripHtml(match[1]);
        if (text.length > 100) {
          return { jobDescription: text, source: 'scraped' };
        }
      }
    }

    return { jobDescription: '', source: 'fallback-needed' };
  } catch {
    return { jobDescription: '', source: 'fallback-needed' };
  }
}
