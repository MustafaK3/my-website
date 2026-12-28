(() => {
  const progress = document.getElementById('progress-bar');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealNodes.forEach(node => revealObserver.observe(node));
  } else {
    revealNodes.forEach(node => node.classList.add('is-visible'));
  }

  const featureVisual = document.querySelector('.feature-visual');
  const steps = [...document.querySelectorAll('.feature-step')];
  if (featureVisual && 'IntersectionObserver' in window) {
    const stepObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const focus = entry.target.dataset.focus;
        featureVisual.dataset.focus = focus;
        steps.forEach(step => step.classList.toggle('is-active', step === entry.target));
      });
    }, { rootMargin: '-34% 0px -34% 0px', threshold: 0.1 });
    steps.forEach(step => stepObserver.observe(step));
    featureVisual.dataset.focus = 'pipeline';
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
