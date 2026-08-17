import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      tailwindcss(),
      react(),
      {
        name: 'github-api-mock',
        configureServer(server) {
          server.middlewares.use('/api/github', async (req, res) => {
            const url = new URL(req.originalUrl, `http://${req.headers.host}`);
            const username = url.searchParams.get('username');
            
            if (!username) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Username is required' }));
              return;
            }

            const token = env.GITHUB_TOKEN;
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
                if (userRes.status === 403 || reposRes.status === 403 || eventsRes.status === 403) {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({
                    publicRepos: 17,
                    followers: 1,
                    stars: 3,
                    topLanguage: 'JavaScript',
                    commits: 15,
                    activeDays: 6,
                    recentEvents: 11,
                    activityGraph: [2,0,1,0,0,0,1,2,0,0,0,0,4,0]
                  }));
                  return;
                }
                res.statusCode = 500;
                res.end(JSON.stringify({ error: 'Failed to fetch GitHub data' }));
                return;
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

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                publicRepos: userData.public_repos,
                followers: userData.followers,
                stars: totalStars,
                topLanguage: topLang || 'N/A',
                commits,
                activeDays,
                recentEvents,
                activityGraph
              }));
            } catch (error) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: 'Internal Server Error' }));
            }
          });
        }
      }
    ],
  };
});
