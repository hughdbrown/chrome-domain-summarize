document.addEventListener('DOMContentLoaded', function() {
  const analyzeBtn = document.getElementById('analyzeBtn');
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const results = document.getElementById('results');
  const domainList = document.getElementById('domainList');

  analyzeBtn.addEventListener('click', analyzeTabs);

  async function analyzeTabs() {
    try {
      analyzeBtn.disabled = true;
      loading.style.display = 'block';
      error.style.display = 'none';
      results.style.display = 'none';

      const tabs = await chrome.tabs.query({});

      const domainCounts = {};

      for (const tab of tabs) {
        if (tab.url) {
          const domain = extractDomain(tab.url);
          if (domain) {
            domainCounts[domain] = (domainCounts[domain] || 0) + 1;
          }
        }
      }

      const sortedDomains = Object.entries(domainCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10);

      displayResults(sortedDomains);

      console.log('Top 10 domains by tab count:');
      sortedDomains.forEach(([domain, count], index) => {
        console.log(`${index + 1}. ${domain}: ${count} tabs`);
      });

    } catch (err) {
      console.error('Error analyzing tabs:', err);
      error.style.display = 'block';
    } finally {
      analyzeBtn.disabled = false;
      loading.style.display = 'none';
    }
  }

  function extractDomain(url) {
    try {
      const urlObj = new URL(url);
      let hostname = urlObj.hostname;

      if (hostname.startsWith('www.')) {
        hostname = hostname.substring(4);
      }

      const parts = hostname.split('.');
      if (parts.length >= 2) {
        return parts.slice(-2).join('.');
      }
      return hostname;
    } catch (e) {
      return null;
    }
  }

  function displayResults(sortedDomains) {
    domainList.innerHTML = '';

    if (sortedDomains.length === 0) {
      domainList.innerHTML = '<p>No domains found.</p>';
    } else {
      sortedDomains.forEach(([domain, count]) => {
        const domainItem = document.createElement('div');
        domainItem.className = 'domain-item';

        domainItem.innerHTML = `
          <span class="domain-name">${domain}</span>
          <span class="domain-count">${count}</span>
        `;

        domainList.appendChild(domainItem);
      });
    }

    results.style.display = 'block';
  }
});