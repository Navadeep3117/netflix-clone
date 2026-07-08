'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/* ===== DATA ===== */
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

const navLinks = ['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List', 'Browse by Languages'];

const footerLinksCol1 = ['Audio Description', 'Help Center', 'Gift Cards', 'Media Center', 'Investor Relations', 'Jobs'];
const footerLinksCol2 = ['Terms of Use', 'Privacy', 'Legal Notices', 'Cookie Preferences', 'Corporate Information', 'Contact Us'];
const footerLinksCol3 = ['Account', 'Ways to Watch', 'Corporate Information', 'Only on Netflix', 'Speed Test'];
const footerLinksCol4 = ['FAQ', 'Redeem Gift Cards', 'Privacy', 'Contact Us', 'Legal Notices', 'Ad Choices'];

/* ===== ICONS ===== */
function PlayIcon({ size = 24, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function InfoIcon({ size = 24, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function PlusIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function LikeIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
    </svg>
  );
}

function ChevronDownIcon({ size = 24, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function SearchIcon({ size = 24, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function BellIcon({ size = 24, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function ChevronLeftIcon({ size = 36, color = 'white' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
    </svg>
  );
}

function ChevronRightIcon({ size = 36, color = 'white' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

/* ===== ROW COMPONENT ===== */
function ContentRow({ title, items, startIndex = 0, showExplore = false }: {
  title: string;
  items: { image: string; title: string; match: number; tags: string[]; maturity: string; duration: string }[];
  startIndex?: number;
  showExplore?: boolean;
}) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const scrollAmount = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  }, []);

  return (
    <div className="netflix-row">
      <h2 className="netflix-row__title">
        <span className="netflix-row__title-text">{title}</span>
        {showExplore && (
          <span className="netflix-row__explore">
            Explore All <ChevronRightIcon size={16} color="#54b9c5" />
          </span>
        )}
      </h2>
      <div className="netflix-row__slider-wrapper">
        <div className="netflix-row__arrow netflix-row__arrow--left" onClick={() => scroll('left')}>
          <ChevronLeftIcon />
        </div>
        <div className="netflix-row__slider" ref={sliderRef}>
          {items.map((item, i) => (
            <div className="netflix-card" key={i}>
              <img className="netflix-card__image" src={item.image} alt={item.title} loading="lazy" />
              <div className="netflix-card__info">
                <div className="netflix-card__mini-btns">
                  <button className="netflix-card__mini-btn netflix-card__mini-btn--play" aria-label="Play">
                    <PlayIcon size={16} color="black" />
                  </button>
                  <button className="netflix-card__mini-btn" aria-label="Add to list" onClick={(e) => { e.stopPropagation(); }}>
                    <PlusIcon size={16} color="white" />
                  </button>
                  <button className="netflix-card__mini-btn" aria-label="Like" onClick={(e) => { e.stopPropagation(); }}>
                    <LikeIcon size={16} color="white" />
                  </button>
                  <button className="netflix-card__mini-btn netflix-card__mini-btn--expand" aria-label="More info" onClick={(e) => { e.stopPropagation(); }}>
                    <InfoIcon size={16} color="white" />
                  </button>
                </div>
                <div className="netflix-card__meta">
                  <span className="netflix-card__match">{item.match}% Match</span>
                  <span className="netflix-card__maturity-small">{item.maturity}</span>
                  <span className="netflix-card__duration">{item.duration}</span>
                </div>
                <div className="netflix-card__tags">
                  {item.tags.map((tag, j) => (
                    <span key={j} className="netflix-card__tag">{j > 0 && <span style={{ margin: '0 4px' }}>•</span>}{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="netflix-row__arrow netflix-row__arrow--right" onClick={() => scroll('right')}>
          <ChevronRightIcon />
        </div>
      </div>
    </div>
  );
}

/* ===== TOP 10 ROW ===== */
function Top10Row() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const scrollAmount = sliderRef.current.clientWidth * 0.7;
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  }, []);

  return (
    <div className="netflix-row">
      <h2 className="netflix-row__title">
        <span className="netflix-row__title-text" style={{ color: '#e50914' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#e50914">
            <path d="M13 2L3 14h9l-1 10 10-12h-9l1-10z" />
          </svg>
          Top 10 in Your Country Today
        </span>
      </h2>
      <div className="netflix-row__slider-wrapper">
        <div className="netflix-row__arrow netflix-row__arrow--left" onClick={() => scroll('left')}>
          <ChevronLeftIcon />
        </div>
        <div className="netflix-row__slider" ref={sliderRef}>
          {posterImages.slice(0, 10).map((img, i) => (
            <div className="netflix-top10" key={i}>
              <span className="netflix-top10__number">{i + 1}</span>
              <img className="netflix-top10__image" src={img} alt={`Top ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
        <div className="netflix-row__arrow netflix-row__arrow--right" onClick={() => scroll('right')}>
          <ChevronRightIcon />
        </div>
      </div>
    </div>
  );
}

/* ===== MAIN COMPONENT ===== */
export default function Home() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [activeNav, setActiveNav] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const buildItems = (startIdx: number, count: number) => {
    return Array.from({ length: count }, (_, i) => {
      const idx = (startIdx + i) % movieTitles.length;
      return {
        image: movieImages[idx],
        title: movieTitles[idx],
        match: matchScores[idx],
        tags: tags[idx],
        maturity: maturityRatings[idx],
        duration: durations[idx],
      };
    });
  };

  const trendingItems = buildItems(0, 10);
  const popularItems = buildItems(5, 10);
  const newReleaseItems = buildItems(10, 10);
  const actionItems = buildItems(2, 10);
  const comedyItems = buildItems(7, 10);
  const scifiItems = buildItems(14, 8);

  return (
    <div className="netflix-app">
      {/* ===== NAVBAR ===== */}
      <nav className={`netflix-nav ${navScrolled ? 'scrolled' : ''}`}>
        <span className="netflix-nav__logo">NETFLIX</span>
        <ul className="netflix-nav__links">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                className={`netflix-nav__link ${activeNav === link ? 'active' : ''}`}
                onClick={() => setActiveNav(link)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="netflix-nav__right">
          <div
            className={`netflix-nav__search ${searchActive ? 'active' : ''}`}
            onClick={() => setSearchActive(true)}
            onBlur={() => setTimeout(() => setSearchActive(false), 200)}
          >
            <SearchIcon size={20} />
            <input
              type="text"
              placeholder="Titles, people, genres"
              onFocus={() => setSearchActive(true)}
            />
          </div>
          <span className="netflix-nav__icon" onClick={() => showToast('No new notifications')}>
            <BellIcon size={20} />
          </span>
          <div className="netflix-nav__profile" onClick={() => setProfileOpen(!profileOpen)}>
            <div className="netflix-nav__avatar">N</div>
            <ChevronDownIcon size={16} />
            <div className={`netflix-nav__dropdown ${profileOpen ? 'open' : ''}`}>
              <a className="netflix-nav__dropdown-item" onClick={() => { showToast('Profile: Navadeep'); setProfileOpen(false); }}>
                Navadeep
              </a>
              <a className="netflix-nav__dropdown-item" onClick={() => { showToast('Manage Profiles'); setProfileOpen(false); }}>
                Manage Profiles
              </a>
              <a className="netflix-nav__dropdown-item" onClick={() => { showToast('Transfer Profile'); setProfileOpen(false); }}>
                Transfer Profile
              </a>
              <a className="netflix-nav__dropdown-item" onClick={() => { showToast('Account'); setProfileOpen(false); }}>
                Account
              </a>
              <a className="netflix-nav__dropdown-item" onClick={() => { showToast('Help Center'); setProfileOpen(false); }}>
                Help Center
              </a>
              <a className="netflix-nav__dropdown-item" onClick={() => { showToast('Signed out'); setProfileOpen(false); }}>
                Sign out of Netflix
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ===== BILLBOARD / HERO ===== */}
      <section className="netflix-billboard">
        <div
          className="netflix-billboard__bg"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop)`,
          }}
        />
        <div className="netflix-billboard__content">
          <h1 className="netflix-billboard__title">Stranger Things</h1>
          <p className="netflix-billboard__description">
            When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl. A love letter to the supernatural classics of the 80s.
          </p>
          <div className="netflix-billboard__buttons">
            <button className="netflix-btn netflix-btn--play" onClick={() => showToast('Now Playing: Stranger Things')}>
              <PlayIcon size={24} color="black" />
              Play
            </button>
            <button className="netflix-btn netflix-btn--info" onClick={() => showToast('More Info: Stranger Things')}>
              <InfoIcon size={24} />
              More Info
            </button>
          </div>
        </div>
        <div className="netflix-billboard__maturity">
          <div className="netflix-maturity">
            <span className="netflix-maturity__rating">TV-14</span>
          </div>
        </div>
      </section>

      {/* ===== CONTENT ROWS ===== */}
      <div style={{ marginTop: '-100px', position: 'relative', zIndex: 5 }}>
        <ContentRow title="Trending Now" items={trendingItems} showExplore />
        <Top10Row />
        <ContentRow title="Popular on Netflix" items={popularItems} showExplore />
        <ContentRow title="New Releases" items={newReleaseItems} showExplore />
        <ContentRow title="Action & Adventure" items={actionItems} />
        <ContentRow title="Comedies" items={comedyItems} />
        <ContentRow title="Sci-Fi & Fantasy" items={scifiItems} />
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="netflix-footer">
        <div className="netflix-footer__social">
          <span className="netflix-footer__social-icon"><FacebookIcon /></span>
          <span className="netflix-footer__social-icon"><InstagramIcon /></span>
          <span className="netflix-footer__social-icon"><TwitterIcon /></span>
          <span className="netflix-footer__social-icon"><YoutubeIcon /></span>
        </div>
        <div className="netflix-footer__links">
          {footerLinksCol1.map((link) => (
            <a key={link} className="netflix-footer__link">{link}</a>
          ))}
          {footerLinksCol2.map((link) => (
            <a key={link} className="netflix-footer__link">{link}</a>
          ))}
          {footerLinksCol3.map((link) => (
            <a key={link} className="netflix-footer__link">{link}</a>
          ))}
          {footerLinksCol4.map((link) => (
            <a key={link} className="netflix-footer__link">{link}</a>
          ))}
        </div>
        <span className="netflix-footer__service-code">Service Code</span>
        <p className="netflix-footer__copy">&copy; 2026 Netflix Clone — Built by Navadeep. This is a UI clone for educational purposes only.</p>
      </footer>

      {/* ===== TOAST ===== */}
      <div className={`netflix-toast ${toastMsg ? 'show' : ''}`}>
        {toastMsg}
      </div>
    </div>
  );
}