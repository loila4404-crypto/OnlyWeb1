// ==========================================
// Admin Panel JavaScript
// ==========================================

const GITHUB_REPO = 'loila4404-crypto/OnlyCliker';
const GITHUB_API = 'https://api.github.com';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  loadGitHubData();
  loadStats();
  loadDownloadLinks();
});

// Load GitHub Repository Data
async function loadGitHubData() {
  try {
    // Get repo info
    const repoResponse = await fetch(`${GITHUB_API}/repos/${GITHUB_REPO}`);
    const repoData = await repoResponse.json();
    
    document.getElementById('repoStars').textContent = repoData.stargazers_count || 0;
    document.getElementById('repoForks').textContent = repoData.forks_count || 0;
    document.getElementById('repoWatchers').textContent = repoData.watchers_count || 0;
    
    // Get latest release
    const releaseResponse = await fetch(`${GITHUB_API}/repos/${GITHUB_REPO}/releases/latest`);
    
    if (releaseResponse.ok) {
      const releaseData = await releaseResponse.json();
      displayRelease(releaseData);
    } else {
      document.querySelector('.release-date').textContent = 'Релизов пока нет';
    }
    
  } catch (error) {
    console.error('Error loading GitHub data:', error);
    document.querySelector('.release-date').textContent = 'Ошибка загрузки';
  }
}

// Display release info
function displayRelease(release) {
  const versionTag = document.querySelector('.version-tag');
  const releaseDate = document.querySelector('.release-date');
  const assetsContainer = document.getElementById('releaseAssets');
  
  versionTag.textContent = release.tag_name;
  
  const date = new Date(release.published_at);
  releaseDate.textContent = date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  // Display assets
  assetsContainer.innerHTML = '';
  release.assets.forEach(asset => {
    const icon = getAssetIcon(asset.name);
    const size = formatBytes(asset.size);
    
    assetsContainer.innerHTML += `
      <div class="asset-item">
        <span class="name">
          <i class="${icon}"></i>
          ${asset.name}
        </span>
        <span class="size">${size}</span>
      </div>
    `;
  });
  
  // Update total downloads
  const totalDownloads = release.assets.reduce((sum, asset) => sum + asset.download_count, 0);
  document.getElementById('totalDownloads').textContent = formatNumber(totalDownloads);
}

// Get icon for asset type
function getAssetIcon(filename) {
  if (filename.endsWith('.exe')) return 'fab fa-windows';
  if (filename.endsWith('.zip')) return 'fas fa-file-archive';
  if (filename.endsWith('.AppImage') || filename.endsWith('.deb')) return 'fab fa-linux';
  if (filename.endsWith('.dmg')) return 'fab fa-apple';
  return 'fas fa-file';
}

// Format bytes to human readable
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// Format number with K/M suffix
function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

// Load stats (mock data for demo)
function loadStats() {
  // In real app, this would fetch from your backend
  animateValue('totalDownloads', 0, 12453, 1500);
  animateValue('totalUsers', 0, 3847, 1500);
  animateValue('activeLicenses', 0, 892, 1500);
  
  // Revenue with dollar sign
  const revenueEl = document.getElementById('revenue');
  animateValue(revenueEl, 0, 15420, 1500, '$');
}

// Animate counter
function animateValue(elementOrId, start, end, duration, prefix = '') {
  const element = typeof elementOrId === 'string' 
    ? document.getElementById(elementOrId) 
    : elementOrId;
  
  if (!element) return;
  
  const range = end - start;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + range * easeProgress);
    
    element.textContent = prefix + formatNumber(current);
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = prefix + formatNumber(end);
    }
  }
  
  requestAnimationFrame(update);
}

// Sync releases from GitHub
async function syncReleases() {
  const btn = event.target;
  const originalText = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Синхронизация...';
  btn.disabled = true;
  
  try {
    await loadGitHubData();
    showNotification('Релизы успешно синхронизированы!', 'success');
  } catch (error) {
    showNotification('Ошибка синхронизации', 'error');
  }
  
  btn.innerHTML = originalText;
  btn.disabled = false;
}

// Load download links from localStorage
function loadDownloadLinks() {
  const links = JSON.parse(localStorage.getItem('downloadLinks') || '{}');
  
  if (links.windowsExe) document.getElementById('windowsExeLink').value = links.windowsExe;
  if (links.windowsPortable) document.getElementById('windowsPortableLink').value = links.windowsPortable;
  if (links.linuxAppImage) document.getElementById('linuxAppImageLink').value = links.linuxAppImage;
  if (links.linuxDeb) document.getElementById('linuxDebLink').value = links.linuxDeb;
}

// Save download links
function saveDownloadLinks() {
  const links = {
    windowsExe: document.getElementById('windowsExeLink').value,
    windowsPortable: document.getElementById('windowsPortableLink').value,
    linuxAppImage: document.getElementById('linuxAppImageLink').value,
    linuxDeb: document.getElementById('linuxDebLink').value
  };
  
  localStorage.setItem('downloadLinks', JSON.stringify(links));
  showNotification('Ссылки сохранены!', 'success');
  
  // Also update the main site download links (in real app, this would update backend/config)
  updateMainSiteLinks(links);
}

// Update main site download links
function updateMainSiteLinks(links) {
  // In a real application, this would:
  // 1. Send to backend API
  // 2. Update config file
  // 3. Trigger site rebuild if static
  console.log('Updating main site links:', links);
}

// Open GitHub settings modal
function openGitHubSettings() {
  showNotification('Настройки GitHub интеграции', 'info');
  // Here you would open a settings modal
}

// Show notification
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
    <span>${message}</span>
  `;
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 16px 24px;
    background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

