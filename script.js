'use strict';
(() => {
  const container = document.querySelector('#experiment-container');
  if (!container) return;
  const experiments = Array.isArray(window.experimentLab) ? window.experimentLab : [];
  function render() {
    const english = window.PortfolioLanguage?.get() === 'en' || document.documentElement.lang === 'en';
    container.replaceChildren();
    experiments.forEach((item, index) => {
      const article = document.createElement('article'); article.className = 'project experiment-card';
      const mediaDiv = document.createElement('div'); mediaDiv.className = 'experiment-media';
      const img = document.createElement('img'); img.className = 'experiment-img'; img.alt = item.title || `Experiment ${index + 1}`;
      const fallbackDiv = document.createElement('div'); fallbackDiv.className = 'experiment-fallback'; fallbackDiv.hidden = true;
      const fallbackIcon = document.createElement('span'); fallbackIcon.textContent = '✦';
      const fallbackText = document.createElement('p'); fallbackText.textContent = item.title || 'Image unavailable';
      fallbackDiv.append(fallbackIcon, fallbackText);
      img.addEventListener('error', () => { img.hidden = true; fallbackDiv.hidden = false; });
      if (item.imageUrl) img.src = item.imageUrl; else { img.hidden = true; fallbackDiv.hidden = false; }
      const captionDiv = document.createElement('div'); captionDiv.className = 'experiment-caption-overlay'; captionDiv.textContent = item.caption || '';
      mediaDiv.append(img, fallbackDiv, captionDiv);
      const bodyDiv = document.createElement('div'); bodyDiv.className = 'project-body experiment-body';
      const tagSpan = document.createElement('span'); tagSpan.className = 'tag'; tagSpan.textContent = item.label || `0${index + 1} / ${english ? 'PROJECT' : 'PROYEK'}`;
      const titleH3 = document.createElement('h3'); titleH3.textContent = item.title || '';
      const descP = document.createElement('p'); descP.textContent = english && item.descriptionEn ? item.descriptionEn : (item.description || '');
      const linkA = document.createElement('button'); linkA.type = 'button'; linkA.className = 'experiment-link'; linkA.textContent = english ? 'Try demo ↗' : 'Coba Demo ↗';
      linkA.setAttribute('aria-haspopup', 'dialog'); linkA.addEventListener('click', () => window.PortfolioDemos.open(item, linkA));
      bodyDiv.append(tagSpan, titleH3, descP, linkA); article.append(mediaDiv, bodyDiv); container.append(article);
    });
  }
  render();
  window.addEventListener('portfolio-language-change', render);
})();
