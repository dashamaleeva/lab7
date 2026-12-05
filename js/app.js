const viewButtons = document.querySelectorAll('.view-btn');
const appWrapper = document.getElementById('appWrapper');

function setViewMode(mode, isManual = false) {
  const isMobile = mode === 'mobile';
  appWrapper.classList.toggle('is-mobile-view', isMobile);
  document.body.classList.toggle('is-mobile', isMobile);

  if (isManual) {
    appWrapper.dataset.manual = mode;
  }

  viewButtons.forEach((btn) => {
    btn.classList.toggle('view-btn--active', btn.dataset.view === mode);
  });
}

viewButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setViewMode(btn.dataset.view, true);
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth <= 768) {
    setViewMode('mobile');
  } else if (!appWrapper.dataset.manual) {
    setViewMode('desktop');
  }
});
