// ==========================================
// Download Manager - Local Files
// ==========================================

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  loadDownloadLinks();
});

// Load download links from admin settings
function loadDownloadLinks() {
  const settings = JSON.parse(localStorage.getItem('downloadLinks') || '{}');
  const files = JSON.parse(localStorage.getItem('uploadedFiles') || '[]');
  
  // Update Windows download button
  const windowsBtns = document.querySelectorAll('.download-card:has(.fa-windows) .btn-primary');
  if (windowsBtns.length > 0 && settings.windows) {
    windowsBtns.forEach(btn => {
      btn.href = settings.windows;
      btn.setAttribute('download', '');
    });
  }
  
  // Update Linux download button
  const linuxBtns = document.querySelectorAll('.download-card:has(.fa-linux) .btn-primary');
  if (linuxBtns.length > 0 && settings.linux) {
    linuxBtns.forEach(btn => {
      btn.href = settings.linux;
      btn.setAttribute('download', '');
    });
  }
  
  // Update version info based on uploaded files
  if (files.length > 0) {
    const latestFile = files.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
    const versionElements = document.querySelectorAll('.version');
    versionElements.forEach(el => {
      if (!el.textContent.includes('Скоро')) {
        el.textContent = `Обновлено ${new Date(latestFile.date).toLocaleDateString('ru-RU')}`;
      }
    });
  }
  
  console.log('Download links loaded:', settings);
}

// Track downloads
function trackDownload(platform) {
  console.log('Download:', platform, new Date().toISOString());
}
