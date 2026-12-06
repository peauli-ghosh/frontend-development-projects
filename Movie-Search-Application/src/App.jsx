import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, Heart, X, ChevronLeft, ChevronRight, Star, Play, ArrowUpRight, Clapperboard, BookmarkCheck, LoaderCircle, Film, SlidersHorizontal } from 'lucide-react';
import { getMovieById, getMovieByTitle, hasApiKey, searchMovies } from './api';

const BODY_KEY_ART = 'https://i0.wp.com/www.cancelledscifi.com/wp-content/uploads/2026/09/the-body-netflix.webp?w=851&ssl=1';
const BODY_NETFLIX = 'https://www.netflix.com/title/81983578';
const CURATED = ['Bottoms', 'Black Swan', 'Crushed', 'The Half of It', 'Atypical', 'Euphoria', 'Badhaai Do', 'Fire'];
const FALLBACK_POSTER = 'https://placehold.co/420x620/171a18/e7e4dc?text=No+Poster';

function useDebouncedValue(value, delay = 450) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function Poster({ movie, className = '' }) {
  const [failed, setFailed] = useState(false);
  return <img className={`poster ${className}`} src={!failed && movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER} alt={`${movie?.Title || 'Movie'} poster`} loading="lazy" onError={() => setFailed(true)} />;
}

function MovieCard({ movie, onOpen, isFavorite, onFavorite, rank }) {
  return <article className="movie-card">
    <button className="poster-button" onClick={() => onOpen(movie)} aria-label={`View ${movie.Title} details`}>
      <Poster movie={movie} />
      {rank && <span className="rank">{String(rank).padStart(2, '0')}</span>}
      <span className="poster-hover"><ArrowUpRight size={21} /></span>
    </button>
    <div className="movie-card-meta">
      <button className="movie-title" onClick={() => onOpen(movie)}>{movie.Title}</button>
      <span>{movie.Year || 'â€”'}{movie.Type === 'series' ? ' Â· Series' : ''}</span>
    </div>
    <button className={`favorite-toggle ${isFavorite ? 'saved' : ''}`} onClick={() => onFavorite(movie)} aria-label={isFavorite ? `Remove ${movie.Title} from favorites` : `Add ${movie.Title} to favorites`} title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
      <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
    </button>
  </article>;
}

function Shelf({ title, eyebrow, movies, onOpen, favorites, onFavorite, loading, error, emptyText }) {
  const rail = useRef(null);
  const move = (direction) => rail.current?.scrollBy({ left: direction * Math.max(260, rail.current.clientWidth * 0.72), behavior: 'smooth' });
  return <section className="shelf">
    <div className="section-heading">
      <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>
      <div className="rail-controls"><button onClick={() => move(-1)} aria-label="Scroll left"><ChevronLeft size={18}/></button><button onClick={() => move(1)} aria-label="Scroll right"><ChevronRight size={18}/></button></div>
    </div>
    {loading ? <div className="inline-loading"><LoaderCircle className="spin" size={20}/> Finding titlesâ€¦</div> : error ? <p className="muted shelf-message">{error}</p> : movies.length ? <div className="movie-rail" ref={rail}>{movies.map((movie, index) => <MovieCard key={movie.imdbID || `${movie.Title}-${index}`} movie={movie} onOpen={onOpen} isFavorite={favorites.some((item) => item.imdbID === movie.imdbID)} onFavorite={onFavorite}/>)}</div> : <p className="muted shelf-message">{emptyText || 'No titles to show yet.'}</p>}
  </section>;
}

function DetailModal({ movie, onClose, isFavorite, onFavorite }) {
  const [details, setDetails] = useState(movie);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    if (!movie?.imdbID) return;
    setLoading(true); setError('');
    getMovieById(movie.imdbID).then((data) => { if (active) setDetails(data); }).catch((err) => { if (active) setError(err.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [movie?.imdbID]);
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open'); };
  }, [onClose]);
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="detail-modal" role="dialog" aria-modal="true" aria-label={`${movie.Title} details`}>
      <button className="modal-close" onClick={onClose} aria-label="Close details"><X size={21}/></button>
      <div className="detail-layout">
        <Poster movie={details} className="detail-poster"/>
        <div className="detail-copy">
          <p className="eyebrow">{details.Type || 'TITLE'} Â· {details.Year || 'â€”'}</p>
          <h2>{details.Title}</h2>
          <div className="detail-facts"><span>{details.Runtime || 'Runtime unavailable'}</span><span>{details.Rated || 'NR'}</span><span>{details.Genre || 'Genre unavailable'}</span></div>
          <div className="rating-line"><Star size={18} fill="currentColor"/><strong>{details.imdbRating && details.imdbRating !== 'N/A' ? details.imdbRating : 'â€”'}</strong><span>/ 10 IMDb</span></div>
          {loading ? <p className="muted"><LoaderCircle className="spin" size={16}/> Loading full detailsâ€¦</p> : error ? <p className="error-text">{error}</p> : <>
            <p className="plot">{details.Plot && details.Plot !== 'N/A' ? details.Plot : 'A plot summary is not available for this title.'}</p>
            <dl className="detail-list">
              {details.Director && details.Director !== 'N/A' && <><dt>Director</dt><dd>{details.Director}</dd></>}
              {details.Actors && details.Actors !== 'N/A' && <><dt>Cast</dt><dd>{details.Actors}</dd></>}
              {details.Language && details.Language !== 'N/A' && <><dt>Language</dt><dd>{details.Language}</dd></>}
              {details.Awards && details.Awards !== 'N/A' && <><dt>Awards</dt><dd>{details.Awards}</dd></>}
            </dl>
          </>}
          <button className={`primary-action ${isFavorite ? 'is-saved' : ''}`} onClick={() => onFavorite(details)}><Heart size={17} fill={isFavorite ? 'currentColor' : 'none'}/>{isFavorite ? 'Saved to favorites' : 'Add to favorites'}</button>
        </div>
      </div>
    </section>
  </div>;
}

export default function App() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query);
  const [activeView, setActiveView] = useState('discover');
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [curated, setCurated] = useState([]);
  const [curatedLoading, setCuratedLoading] = useState(true);
  const [curatedError, setCuratedError] = useState('');
  const [heroTitle, setHeroTitle] = useState(null);
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lumiere-favorites') || '[]'); } catch { return []; }
  });
  const resultTop = useRef(null);

  useEffect(() => { localStorage.setItem('lumiere-favorites', JSON.stringify(favorites)); }, [favorites]);

  useEffect(() => {
    if (!hasApiKey()) { setCuratedLoading(false); setCuratedError('Add your OMDb API key in .env to load movie posters and details.'); return; }
    let active = true;
    setCuratedLoading(true); setCuratedError('');
    Promise.allSettled(CURATED.map((title) => getMovieByTitle(title))).then((items) => {
      if (!active) return;
      const found = items.filter((item) => item.status === 'fulfilled').map((item) => item.value);
      setCurated(found);
      if (!found.length) setCuratedError('Could not load the curated titles. Check your API key and connection.');
    }).finally(() => { if (active) setCuratedLoading(false); });
    getMovieByTitle('The Body').then((data) => { if (active && data.Year === '2026') setHeroTitle(data); }).catch(() => {});
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!debouncedQuery.trim()) { setResults([]); setTotalResults(0); setSearchError(''); setSearchLoading(false); return; }
    if (!hasApiKey()) { setSearchError('Add your OMDb API key in .env to search.'); return; }
    let active = true;
    setSearchLoading(true); setSearchError('');
    searchMovies(debouncedQuery.trim(), page).then((data) => {
      if (!active) return;
      setResults(data.Search || []); setTotalResults(Number(data.totalResults || 0));
    }).catch((error) => { if (active) { setResults([]); setTotalResults(0); setSearchError(error.message); } }).finally(() => { if (active) setSearchLoading(false); });
    return () => { active = false; };
  }, [debouncedQuery, page]);

  const toggleFavorite = useCallback((movie) => {
    if (!movie?.imdbID) return;
    setFavorites((current) => current.some((item) => item.imdbID === movie.imdbID) ? current.filter((item) => item.imdbID !== movie.imdbID) : [...current, { imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Poster: movie.Poster, Type: movie.Type }]);
  }, []);
  const openMovie = useCallback((movie) => setSelected(movie), []);
  const closeMovie = useCallback(() => setSelected(null), []);
  const isSearching = Boolean(debouncedQuery.trim());
  const showingFavorites = activeView === 'favorites' && !isSearching;
  const pageCount = Math.ceil(totalResults / 10);
  const favoritesHeading = useMemo(() => `${favorites.length} saved ${favorites.length === 1 ? 'title' : 'titles'}`, [favorites.length]);

  const changeView = (view) => { setActiveView(view); setQuery(''); setPage(1); setResults([]); setSearchError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const updateQuery = (value) => { setQuery(value); setPage(1); setActiveView('discover'); };

  return <div className="app-shell">
    <header className="topbar">
      <a className="wordmark" href="#top" onClick={() => changeView('discover')}>Lumi<span>Ã¨</span>re<i>.</i></a>
      <nav className="main-nav" aria-label="Main navigation"><button className={activeView === 'discover' ? 'active' : ''} onClick={() => changeView('discover')}>Discover</button><button className={activeView === 'favorites' ? 'active' : ''} onClick={() => changeView('favorites')}>Favorites <span className="nav-count">{favorites.length}</span></button></nav>
      <label className="search-box"><Search size={17}/><input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Films, series, peopleâ€¦" aria-label="Search movies and series"/><kbd>âŒ•</kbd>{query && <button className="clear-search" onClick={() => updateQuery('')} aria-label="Clear search"><X size={15}/></button>}</label>
    </header>

    {!isSearching && !showingFavorites && <>
      <main id="top">
        <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,9,8,.97) 0%, rgba(7,9,8,.78) 32%, rgba(7,9,8,.18) 72%, rgba(7,9,8,.18) 100%), linear-gradient(0deg, #090a09 0%, transparent 42%), url("${BODY_KEY_ART}")` }}>
          <div className="hero-inner">
            <p className="hero-kicker"><span className="live-dot"/> THE LUMIÃˆRE SPOTLIGHT Â· NETFLIX SERIES</p>
            <h1>The Body<span className="hero-period">.</span></h1>
            <div className="hero-subline"><span>2026</span><span>8 episodes</span><span>Drama Â· Mystery</span></div>
            <p className="hero-description">A dance-team initiation goes wrong. Catholic guilt, unholy desires and ghostly visions follow. A new teen psychodrama from Quinn Shephard.</p>
            <div className="hero-actions"><button className="hero-button" onClick={() => heroTitle ? openMovie(heroTitle) : window.open(BODY_NETFLIX, '_blank', 'noopener,noreferrer')}><Play size={15} fill="currentColor"/> Explore the series</button><a className="text-link" href={BODY_NETFLIX} target="_blank" rel="noreferrer">Watch on Netflix <ArrowUpRight size={15}/></a></div>
            <p className="hero-credit">Featuring Kristina Bogic, Sara Boustany & Geena Meszaros</p>
          </div>
          <div className="hero-index"><span>01</span><span className="index-line"/><span>SPOTLIGHT</span></div>
        </section>

        <div className="content-wrap">
          <Shelf title="Queer stories, first." eyebrow="A LITTLE OUT OF THE ORDINARY" movies={curated} onOpen={openMovie} favorites={favorites} onFavorite={toggleFavorite} loading={curatedLoading} error={curatedError} emptyText="Your first collection will appear here once the API key is connected."/>
          <section className="search-callout"><div><p className="eyebrow">LOOKING FOR SOMETHING ELSE?</p><h2>Find your next favourite.</h2><p>Search the OMDb catalogue by title and explore the details.</p></div><label className="large-search"><Search size={19}/><input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Try a title, like Portrait of a Lady on Fire" aria-label="Search the catalogue"/></label></section>
        </div>
      </main>
    </>}

    {(isSearching || showingFavorites) && <main className="content-wrap results-page" ref={resultTop}>
      <div className="results-heading"><div><p className="eyebrow">{showingFavorites ? 'YOUR COLLECTION' : 'SEARCH THE CATALOGUE'}</p><h1>{showingFavorites ? 'Saved titles' : <>Results for <em>â€œ{debouncedQuery}â€</em></>}</h1><p className="muted">{showingFavorites ? favoritesHeading : `${totalResults.toLocaleString()} titles found`}</p></div><span className="results-mark"><Clapperboard size={25}/></span></div>
      {showingFavorites ? favorites.length ? <div className="results-grid">{favorites.map((movie) => <MovieCard key={movie.imdbID} movie={movie} onOpen={openMovie} isFavorite favorites={favorites} onFavorite={toggleFavorite}/>)}</div> : <div className="empty-state"><BookmarkCheck size={30}/><h2>No saved titles yet</h2><p>Use the heart on a movie poster to keep it here.</p><button className="secondary-action" onClick={() => changeView('discover')}>Browse titles</button></div> : searchLoading ? <div className="page-loading"><LoaderCircle className="spin" size={28}/><span>Searching the catalogueâ€¦</span></div> : searchError ? <div className="empty-state"><Film size={30}/><h2>Search unavailable</h2><p>{searchError}</p></div> : results.length ? <><div className="results-grid">{results.map((movie) => <MovieCard key={movie.imdbID} movie={movie} onOpen={openMovie} isFavorite={favorites.some((item) => item.imdbID === movie.imdbID)} onFavorite={toggleFavorite}/>)}</div><div className="pagination"><span>Page {page} of {pageCount}</span><div><button disabled={page <= 1} onClick={() => { setPage((p) => p - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="Previous page"><ChevronLeft size={18}/></button><button disabled={page >= pageCount} onClick={() => { setPage((p) => p + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="Next page"><ChevronRight size={18}/></button></div></div></> : <div className="empty-state"><Search size={30}/><h2>No titles found</h2><p>Try a different title or spelling.</p></div>}
    </main>}

    <footer className="footer"><span className="wordmark">Lumi<span>Ã¨</span>re<i>.</i></span><span>Discover something worth watching.</span><span>Movie data via OMDb API</span></footer>
    {selected && <DetailModal movie={selected} onClose={closeMovie} isFavorite={favorites.some((item) => item.imdbID === selected.imdbID)} onFavorite={toggleFavorite}/>}
  </div>;
}

