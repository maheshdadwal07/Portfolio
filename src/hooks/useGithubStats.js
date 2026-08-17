import { useState, useEffect } from 'react';

// Use a simple memory cache so that navigating between Hero and Github section
// doesn't cause a re-fetch, but refreshing the page does.
let cache = null;

export const useGithubStats = (username) => {
  const [stats, setStats] = useState({
    publicRepos: null,
    followers: null,
    stars: null,
    topLanguage: null,
    loading: !cache,
    error: false,
  });

  useEffect(() => {
    if (!username) return;
    if (cache) {
      setStats(cache);
      return;
    }
    
    const fetchStats = async () => {
      try {
        const response = await fetch(`/api/github?username=${username}`, {
          cache: 'no-store'
        });
        
        if (!response.ok) throw new Error('Failed to fetch from proxy');
        
        const data = await response.json();
        
        const newStats = {
          publicRepos: data.publicRepos,
          followers: data.followers,
          stars: data.stars,
          topLanguage: data.topLanguage || 'N/A',
          commits: data.commits || 0,
          activeDays: data.activeDays || 0,
          recentEvents: data.recentEvents || 0,
          activityGraph: data.activityGraph || [],
          loading: false,
          error: false,
        };
        
        cache = newStats;
        setStats(newStats);
      } catch (err) {
        setStats(prev => ({ ...prev, loading: false, error: true }));
      }
    };

    fetchStats();
  }, [username]);

  return stats;
};
