/* ==========================================
   NETFLIX HOMEPAGE CLONE - JAVASCRIPT
   ========================================== */

// ===== DATA =====
const movieImages = [
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1460881680858-30d872d5b530?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1518676590747-1e3dcf5a4e32?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1468276311594-df7cb65d8df6?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop',
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=225&fit=crop',
];

const posterImages = [
  'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=260&h=380&fit=crop',
  'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=260&h=380&fit=crop',
];

const movieTitles = [
  'Stranger Things', 'The Crown', 'Breaking Bad', 'Wednesday', 'Squid Game',
  'Money Heist', 'Dark', 'Ozark', 'Narcos', 'The Witcher',
  'Bridgerton', 'Peaky Blinders', 'Black Mirror', 'Mindhunter', 'The Queen\'s Gambit',
  'Lupin', 'Arcane', 'Cobra Kai', 'Outer Banks', 'Emily in Paris',
];

const tags = [
  ['Thriller', 'Sci-Fi'], ['Drama', 'History'], ['Crime', 'Drama'], ['Comedy', 'Horror'],
  ['Thriller', 'Drama'], ['Action', 'Crime'], ['Sci-Fi', 'Thriller'], ['Crime', 'Drama'],
  ['Crime', 'Biography'], ['Fantasy', 'Action'], ['Romance', 'Drama'], ['Crime', 'Drama'],
  ['Sci-Fi', 'Thriller'], ['Crime', 'Thriller'], ['Drama', 'Period'], ['Crime', 'Mystery'],
  ['Animation', 'Action'], ['Action', 'Comedy'], ['Adventure', 'Drama'], ['Comedy', 'Romance'],
];

const matchScores = [97, 95, 99, 93, 98, 96, 94, 95, 92, 91, 88, 96, 93, 90, 97, 89, 94, 86, 87, 85];
const maturityRatings = ['TV-14', 'TV-MA', 'TV-MA', 'TV-14', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-MA', 'TV-14', 'TV-14', 'TV-14', 'TV-MA'];
const durations = ['4 Seasons', '6 Seasons', '5 Seasons', '1 Season', '1 Season', '5 Seasons', '3 Seasons', '4 Seasons', '3 Seasons', '3 Seasons', '3 Seasons', '6 Seasons', '6 Seasons', '2 Seasons', '1 Season', '3 Seasons', '2 Seasons', '6 Seasons', '4 Seasons', '4 Seasons'];

// ===== TOAST =====
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== SEARCH BOX =====
const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('focus', () => searchBox.classList.add('active'));
searchInput.addEventListener('blur', () => setTimeout(() => searchBox.classList.remove('active'), 200));
searchBox.addEventListener('click', (e) => {
  if (e.target !== searchInput) searchInput.focus();
});

// ===== PROFILE DROPDOWN =====
const profileMenu = document.getElementById('profileMenu');
const profileDropdown = document.getElementById('profileDropdown');
profileMenu.addEventListener('click', (e) => {
  e.stopPropagation();
  profileDropdown.classList.toggle('open');
});
document.addEventListener('click', () => profileDropdown.classList.remove('open'));
profileDropdown.querySelectorAll('.netflix-nav__dropdown-item').forEach(item => {
  item.addEventListener('click', () => {
    showToast(item.textContent.trim());
    profileDropdown.classList.remove('open');
  });
});

// ===== NOTIFICATION BELL =====
document.getElementById('notifBell').addEventListener('click', () => {
  showToast('No new notifications');
});

// ===== BUILD CARDS =====
function buildItems(startIdx, count) {
  const items = [];
  for (let i = 0; i < count; i++) {
    const idx = (startIdx + i) % movieTitles.length;
    items.push({
      image: movieImages[idx],
      title: movieTitles[idx],
      match: matchScores[idx],
      tags: tags[idx],
      maturity: maturityRatings[idx],
      duration: durations[idx],
    });
  }
  return items;
}

function createCard(item) {
  const card = document.createElement('div');
  card.className = 'netflix-card';
  card.innerHTML = `
    <img class="netflix-card__image" src="${item.image}" alt="${item.title}" loading="lazy" />
    <div class="netflix-card__info">
      <div class="netflix-card__mini-btns">
        <button class="netflix-card__mini-btn netflix-card__mini-btn--play" aria-label="Play" onclick="event.stopPropagation(); showToast('Playing: ${item.title}')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <button class="netflix-card__mini-btn" aria-label="Add to list" onclick="event.stopPropagation(); showToast('Added to My List: ${item.title}')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <button class="netflix-card__mini-btn" aria-label="Like" onclick="event.stopPropagation(); showToast('Liked: ${item.title}')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
        </button>
        <button class="netflix-card__mini-btn netflix-card__mini-btn--expand" aria-label="More info" onclick="event.stopPropagation(); showToast('More Info: ${item.title}')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        </button>
      </div>
      <div class="netflix-card__meta">
        <span class="netflix-card__match">${item.match}% Match</span>
        <span class="netflix-card__maturity-small">${item.maturity}</span>
        <span class="netflix-card__duration">${item.duration}</span>
      </div>
      <div class="netflix-card__tags">
        ${item.tags.map((t, j) => `<span class="netflix-card__tag">${j > 0 ? ' &bull; ' : ''}${t}</span>`).join('')}
      </div>
    </div>
  `;
  return card;
}

// ===== BUILD ROWS =====
function createRow(title, items, showExplore) {
  const row = document.createElement('div');
  row.className = 'netflix-row';

  const titleEl = document.createElement('h2');
  titleEl.className = 'netflix-row__title';
  titleEl.innerHTML = `
    <span class="netflix-row__title-text">${title}</span>
    ${showExplore ? '<span class="netflix-row__explore">Explore All <svg width="16" height="16" viewBox="0 0 24 24" fill="#54b9c5"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></span>' : ''}
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'netflix-row__slider-wrapper';

  const leftArrow = document.createElement('div');
  leftArrow.className = 'netflix-row__arrow netflix-row__arrow--left';
  leftArrow.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="white"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>';

  const rightArrow = document.createElement('div');
  rightArrow.className = 'netflix-row__arrow netflix-row__arrow--right';
  rightArrow.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="white"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>';

  const slider = document.createElement('div');
  slider.className = 'netflix-row__slider';
  items.forEach(item => slider.appendChild(createCard(item)));

  leftArrow.addEventListener('click', () => slider.scrollBy({ left: -slider.clientWidth * 0.8, behavior: 'smooth' }));
  rightArrow.addEventListener('click', () => slider.scrollBy({ left: slider.clientWidth * 0.8, behavior: 'smooth' }));

  wrapper.appendChild(leftArrow);
  wrapper.appendChild(slider);
  wrapper.appendChild(rightArrow);
  row.appendChild(titleEl);
  row.appendChild(wrapper);
  return row;
}

// ===== BUILD TOP 10 ROW =====
function createTop10Row() {
  const row = document.createElement('div');
  row.className = 'netflix-row';

  const titleEl = document.createElement('h2');
  titleEl.className = 'netflix-row__title';
  titleEl.innerHTML = `
    <span class="netflix-row__title-text" style="color: #e50914;">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#e50914"><path d="M13 2L3 14h9l-1 10 10-12h-9l1-10z"/></svg>
      Top 10 in Your Country Today
    </span>
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'netflix-row__slider-wrapper';

  const leftArrow = document.createElement('div');
  leftArrow.className = 'netflix-row__arrow netflix-row__arrow--left';
  leftArrow.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="white"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>';

  const rightArrow = document.createElement('div');
  rightArrow.className = 'netflix-row__arrow netflix-row__arrow--right';
  rightArrow.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="white"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>';

  const slider = document.createElement('div');
  slider.className = 'netflix-row__slider';

  for (let i = 0; i < 10; i++) {
    const top10 = document.createElement('div');
    top10.className = 'netflix-top10';
    top10.innerHTML = `
      <span class="netflix-top10__number">${i + 1}</span>
      <img class="netflix-top10__image" src="${posterImages[i]}" alt="Top ${i + 1}" loading="lazy" />
    `;
    top10.addEventListener('click', () => showToast(`Top ${i + 1}: ${movieTitles[i]}`));
    slider.appendChild(top10);
  }

  leftArrow.addEventListener('click', () => slider.scrollBy({ left: -slider.clientWidth * 0.7, behavior: 'smooth' }));
  rightArrow.addEventListener('click', () => slider.scrollBy({ left: slider.clientWidth * 0.7, behavior: 'smooth' }));

  wrapper.appendChild(leftArrow);
  wrapper.appendChild(slider);
  wrapper.appendChild(rightArrow);
  row.appendChild(titleEl);
  row.appendChild(wrapper);
  return row;
}

// ===== INIT =====
function init() {
  const container = document.getElementById('rowsContainer');
  container.appendChild(createRow('Trending Now', buildItems(0, 10), true));
  container.appendChild(createTop10Row());
  container.appendChild(createRow('Popular on Netflix', buildItems(5, 10), true));
  container.appendChild(createRow('New Releases', buildItems(10, 10), true));
  container.appendChild(createRow('Action & Adventure', buildItems(2, 10), false));
  container.appendChild(createRow('Comedies', buildItems(7, 10), false));
  container.appendChild(createRow('Sci-Fi & Fantasy', buildItems(14, 8), false));
}

document.addEventListener('DOMContentLoaded', init);