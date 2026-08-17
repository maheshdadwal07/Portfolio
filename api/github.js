export default async function handler(req, res) {
  const { username } = req.query;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  const token = process.env.GITHUB_TOKEN;
  const headers = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'Portfolio-App',
  };

  if (token) {
    headers['Authorization'] = `token ${token}`;
  }

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers }),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=100`, { headers })
    ]);

    if (!userRes.ok || !reposRes.ok || !eventsRes.ok) {
      return res.status(500).json({ error: 'Failed to fetch GitHub data' });
    }

    const userData = await userRes.json();
    const reposData = await reposRes.json();
    const eventsData = await eventsRes.json();

    let totalStars = 0;
    const langCounts = {};
    reposData.forEach(repo => {
      totalStars += repo.stargazers_count;
      if (repo.language && repo.language !== 'HTML' && repo.language !== 'CSS') {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    });

    let topLang = null;
    let maxCount = 0;
    for (const [lang, count] of Object.entries(langCounts)) {
      if (count > maxCount) {
        maxCount = count;
        topLang = lang;
      }
    }

    let commits = 0;
    const activityMap = {};
    const today = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      activityMap[d.toISOString().split('T')[0]] = 0;
    }

    let activeDays = 0;
    let recentEvents = 0;
    if (Array.isArray(eventsData)) {
      recentEvents = eventsData.length;
      const uniqueDays = new Set();
      eventsData.forEach(ev => {
        if (ev.type === 'PushEvent' && ev.payload?.commits) {
          commits += ev.payload.commits.length;
        }
        if (ev.created_at) {
          const dateStr = ev.created_at.split('T')[0];
          uniqueDays.add(dateStr);
          if (activityMap[dateStr] !== undefined) {
            activityMap[dateStr]++;
          }
        }
      });
      activeDays = uniqueDays.size;
    }

    const activityGraph = Object.values(activityMap);

    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    
    return res.status(200).json({
      publicRepos: userData.public_repos,
      followers: userData.followers,
      stars: totalStars,
      topLanguage: topLang || 'N/A',
      commits,
      activeDays,
      recentEvents,
      activityGraph
    });
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
