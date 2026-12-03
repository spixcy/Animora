export const GITHUB_REPO_SLUG = 'spixcy/Animora';

export const GITHUB_URLS = {
  repo: 'https://github.com/spixcy/Animora',
  fork: 'https://github.com/spixcy/Animora/fork',
  contributing: 'https://github.com/spixcy/Animora/blob/main/CONTRIBUTING.md',
  submitComponent: 'https://github.com/spixcy/Animora/issues/new?template=component_submission.yml',
  bugReport: 'https://github.com/spixcy/Animora/issues/new?template=bug_report.yml',
  featureRequest: 'https://github.com/spixcy/Animora/issues/new?template=feature_request.yml',
  issues: 'https://github.com/spixcy/Animora/issues',
  pulls: 'https://github.com/spixcy/Animora/pulls',
};

const CACHE_KEY = 'animora-github-community-v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // ignore storage errors
  }
}

/**
 * Fetches live public GitHub metadata and contributors for spixcy/Animora.
 * Never fabricates numbers; gracefully omits stats if rate-limited or offline.
 */
export async function fetchAnimoraCommunityData() {
  const cached = readCache();
  if (cached) return cached;

  const [repoRes, contribRes] = await Promise.allSettled([
    fetch('https://api.github.com/repos/spixcy/Animora', {
      headers: { Accept: 'application/vnd.github+json' },
    }),
    fetch('https://api.github.com/repos/spixcy/Animora/contributors?per_page=12', {
      headers: { Accept: 'application/vnd.github+json' },
    }),
  ]);

  let repoStats = null;
  if (repoRes.status === 'fulfilled' && repoRes.value.ok) {
    try {
      const repoJson = await repoRes.value.json();
      if (typeof repoJson.stargazers_count === 'number' || typeof repoJson.forks_count === 'number') {
        repoStats = {
          stars: typeof repoJson.stargazers_count === 'number' ? repoJson.stargazers_count : null,
          forks: typeof repoJson.forks_count === 'number' ? repoJson.forks_count : null,
        };
      }
    } catch {
      repoStats = null;
    }
  }

  let contributors = null;
  if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
    try {
      const list = await contribRes.value.json();
      if (Array.isArray(list)) {
        contributors = list
          .filter((item) => item && item.login && item.type !== 'Bot')
          .map((item) => ({
            login: item.login,
            avatarUrl: item.avatar_url,
            profileUrl: item.html_url,
            contributions: typeof item.contributions === 'number' ? item.contributions : null,
          }));
      }
    } catch {
      contributors = null;
    }
  }

  const result = {
    repoStats,
    contributors,
    contributorCount: Array.isArray(contributors) ? contributors.length : null,
  };

  if (repoStats || contributors) {
    writeCache(result);
  }

  return result;
}
