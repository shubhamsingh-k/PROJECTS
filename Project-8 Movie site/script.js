const movies = [
  { id: 1, title: "Dune: Part Two", year: 2024, rating: 8.6, genre: "Sci-Fi", runtime: "2h 46m", label: "TRENDING", image: "https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. A sweeping science-fiction epic about destiny, power, and the cost of becoming a legend." },
  { id: 2, title: "The Batman", year: 2022, rating: 7.8, genre: "Thriller", runtime: "2h 56m", label: "DARK & GRITTY", image: "https://image.tmdb.org/t/p/w780/74xTEgt7R36Fpooo50r9T25onhq.jpg", description: "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a sadistic killer known as the Riddler." },
  { id: 3, title: "Spider-Man: Across the Spider-Verse", year: 2023, rating: 8.7, genre: "Animation", runtime: "2h 20m", label: "FAN FAVOURITE", image: "https://image.tmdb.org/t/p/w780/8Vt6mWEReuy4Of61Lnj5Xjrgj2.jpg", description: "Miles Morales is catapulted across the multiverse, where he encounters a team of Spider-People charged with protecting its existence. A visually inventive adventure about identity and belonging." },
  { id: 4, title: "Oppenheimer", year: 2023, rating: 8.3, genre: "Drama", runtime: "3h 00m", label: "AWARD WINNER", image: "https://image.tmdb.org/t/p/w780/ptpr0kGAckfQkJeJIt8st5dglvd.jpg", description: "The story of J. Robert Oppenheimer and his role in the development of the atomic bomb, exploring the brilliance, ambition, and moral consequences behind a world-changing discovery." },
  { id: 5, title: "Top Gun: Maverick", year: 2022, rating: 8.2, genre: "Action", runtime: "2h 10m", label: "HIGH OCTANE", image: "https://image.tmdb.org/t/p/w780/62HCnUTziyWcpDaBO2i1DX17ljH.jpg", description: "After more than thirty years of service, Pete 'Maverick' Mitchell returns to train a new generation of elite pilots for a mission that demands the ultimate sacrifice." },
  { id: 6, title: "Interstellar", year: 2014, rating: 8.7, genre: "Adventure", runtime: "2h 49m", label: "TIMELESS", image: "https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars. A deeply human story about time, love, and survival." },
  { id: 7, title: "The Fall Guy", year: 2024, rating: 7.0, genre: "Action", runtime: "2h 06m", label: "GOOD VIBES", image: "https://image.tmdb.org/t/p/w780/tSz1qsmSJon0rqjHBxXsomqjBi.jpg", description: "A battered stuntman gets pulled into a mystery when the star of a movie disappears. Action, romance, and a love letter to the people who make movie magic happen." },
  { id: 8, title: "Poor Things", year: 2023, rating: 7.8, genre: "Drama", runtime: "2h 21m", label: "UNEXPECTED", image: "https://image.tmdb.org/t/p/w780/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg", description: "The incredible tale and fantastical evolution of Bella Baxter, a young woman brought back to life by an unconventional scientist, as she discovers the world on her own terms." },
  { id: 9, title: "The Creator", year: 2023, rating: 6.7, genre: "Sci-Fi", runtime: "2h 13m", label: "FUTURE WORLDS", image: "https://image.tmdb.org/t/p/w780/vBZ0qvaRxqEhZwl6LWmruJqWE8Z.jpg", description: "Amid a future war between humanity and artificial intelligence, a former soldier is recruited to find a weapon that could change the course of the conflict." },
  { id: 10, title: "John Wick: Chapter 4", year: 2023, rating: 7.7, genre: "Action", runtime: "2h 49m", label: "NON-STOP", image: "https://image.tmdb.org/t/p/w780/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg", description: "John Wick uncovers a path to defeating the High Table, but before he can earn his freedom, he must face a new enemy with powerful alliances around the world." },
  { id: 11, title: "The Menu", year: 2022, rating: 7.2, genre: "Thriller", runtime: "1h 47m", label: "TWISTED", image: "https://image.tmdb.org/t/p/w780/fPtUgMcLIboqlTlPrq0bQpKK8eq.jpg", description: "A couple travels to a remote island for an exclusive restaurant experience, where a celebrated chef has prepared a lavish menu with some shocking surprises." },
  { id: 12, title: "Elemental", year: 2023, rating: 7.0, genre: "Animation", runtime: "1h 42m", label: "FEEL-GOOD", image: "https://image.tmdb.org/t/p/w780/4Y1WNkd88JXmGfhtWR7dmDAo1T2.jpg", description: "In a city where fire, water, land, and air residents live together, a fiery young woman and a go-with-the-flow guy discover how much they have in common." }
];

const trendingGrid = document.querySelector("#trending-grid");
const topRatedGrid = document.querySelector("#top-rated-grid");
const watchlistGrid = document.querySelector("#watchlist-grid");
const searchInput = document.querySelector("#movie-search");
const genreFilter = document.querySelector("#genre-filter");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const emptyWatchlist = document.querySelector("#empty-watchlist");
const watchlistCount = document.querySelector("#watchlist-count");
const modal = document.querySelector("#movie-modal");
const toast = document.querySelector("#toast");

let watchlist = loadWatchlist();
let activeMovieId = null;
let toastTimer;

function loadWatchlist() {
  try {
    const saved = JSON.parse(localStorage.getItem("cinescope-watchlist"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveWatchlist() {
  localStorage.setItem("cinescope-watchlist", JSON.stringify(watchlist));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function movieCard(movie) {
  const saved = watchlist.includes(movie.id);
  return `
    <article class="movie-card">
      <div class="poster-wrap">
        <div class="poster-art" role="img" aria-label="${escapeHTML(movie.title)} poster"
          style="background-image: linear-gradient(0deg, rgba(5,7,10,.2), transparent 45%), url('${movie.image}')"></div>
        <div class="poster-top">
          <span class="poster-badge">${escapeHTML(movie.label)}</span>
          <button class="save-button ${saved ? "saved" : ""}" data-save="${movie.id}" aria-label="${saved ? "Remove from" : "Add to"} watchlist" title="${saved ? "Remove from watchlist" : "Add to watchlist"}">${saved ? "✓" : "+"}</button>
        </div>
        <div class="poster-bottom"><span>${escapeHTML(movie.genre)}</span><span class="stars">★ ${movie.rating.toFixed(1)}</span></div>
      </div>
      <div class="card-info">
        <div class="card-title-row"><h3 class="card-title">${escapeHTML(movie.title)}</h3><span class="card-year">${movie.year}</span></div>
        <p class="card-subtitle">${escapeHTML(movie.runtime)} <span>·</span> ${escapeHTML(movie.genre)}</p>
        <button class="view-details" data-details="${movie.id}">View details ↗</button>
      </div>
    </article>`;
}

function renderMovies() {
  const query = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  const filtered = movies.filter(movie => {
    const matchesQuery = `${movie.title} ${movie.genre} ${movie.year}`.toLowerCase().includes(query);
    return matchesQuery && (genre === "All" || movie.genre === genre);
  });

  trendingGrid.innerHTML = filtered.map(movieCard).join("");
  resultsCount.textContent = query || genre !== "All"
    ? `Showing ${filtered.length} ${filtered.length === 1 ? "result" : "results"}`
    : "Showing all picks";
  emptyState.hidden = filtered.length > 0;

  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 4);
  topRatedGrid.innerHTML = topRated.map(movieCard).join("");

  const savedMovies = movies.filter(movie => watchlist.includes(movie.id));
  watchlistGrid.innerHTML = savedMovies.map(movieCard).join("");
  emptyWatchlist.hidden = savedMovies.length > 0;
  watchlistCount.textContent = watchlist.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function toggleWatchlist(id) {
  const movie = movies.find(item => item.id === id);
  if (!movie) return;
  if (watchlist.includes(id)) {
    watchlist = watchlist.filter(savedId => savedId !== id);
    showToast(`Removed "${movie.title}" from your watchlist`);
  } else {
    watchlist.push(id);
    showToast(`Saved "${movie.title}" to your watchlist`);
  }
  saveWatchlist();
  renderMovies();
  if (activeMovieId === id) updateModalButton();
}

function openDetails(id) {
  const movie = movies.find(item => item.id === id);
  if (!movie) return;
  activeMovieId = id;
  document.querySelector("#modal-poster").style.backgroundImage = `url('${movie.image}')`;
  document.querySelector("#modal-title").textContent = movie.title;
  document.querySelector("#modal-meta").innerHTML = `<span>★ ${movie.rating.toFixed(1)}</span><span>${movie.year}</span><span>${escapeHTML(movie.runtime)}</span><span>${escapeHTML(movie.genre)}</span>`;
  document.querySelector("#modal-description").textContent = movie.description;
  document.querySelector("#modal-tags").innerHTML = [movie.genre, movie.year, "CineScope pick"].map(tag => `<span>${escapeHTML(tag)}</span>`).join("");
  updateModalButton();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector("#modal-close").focus();
}

function updateModalButton() {
  const button = document.querySelector("#modal-watchlist");
  const saved = watchlist.includes(activeMovieId);
  button.textContent = saved ? "✓ Saved to watchlist" : "＋ Add to watchlist";
  button.disabled = saved;
  button.style.opacity = saved ? ".75" : "1";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeMovieId = null;
}

document.addEventListener("click", event => {
  const saveButton = event.target.closest("[data-save]");
  const detailsButton = event.target.closest("[data-details]");
  if (saveButton) toggleWatchlist(Number(saveButton.dataset.save));
  if (detailsButton) openDetails(Number(detailsButton.dataset.details));
});

searchInput.addEventListener("input", renderMovies);
genreFilter.addEventListener("change", renderMovies);
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  genreFilter.value = "All";
  renderMovies();
  showToast("Search and filters cleared");
});

document.querySelector("#modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
document.querySelector("#modal-watchlist").addEventListener("click", () => {
  if (activeMovieId !== null) toggleWatchlist(activeMovieId);
});
document.querySelector("#hero-surprise").addEventListener("click", () => {
  const randomMovie = movies[Math.floor(Math.random() * movies.length)];
  openDetails(randomMovie.id);
});

document.querySelector("#profile-button").addEventListener("click", () => {
  showToast("Welcome to CineScope — enjoy exploring!");
});

const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

renderMovies();
