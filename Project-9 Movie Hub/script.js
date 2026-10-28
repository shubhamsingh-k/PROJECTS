
// API = "http://www.omdbapi.com/?i=tt3896198&apikey=58360e61&s=avenger"

const hamburger = document.querySelector("#hamburger");
const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const options = document.querySelector("#options");


const NO_POSTER = "https://placehold.co/300x450/18181b/a1a1aa?text=No+Poster";


movieForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = movieInput.value.trim();

    if (!query) {
        movieInput.focus();
        return;
    }
    
    searchMovies(query);
});

async function searchMovies(movieName){

    movieHub.innerHTML =  `<div class="col-span-full flex justify-center py-20"><span class="loader"></span></div>`;

    try {

    const response = await fetch(`https://www.omdbapi.com/?apikey=58360e61&s=${encodeURIComponent(movieName)}`);
        const data = await response.json();
     

     if (data.Response === "True") {
        displayMovies(data.Search);
        
     }
     else {
        
        movieHub.innerHTML = `<p class="col-span-full text-center text-red-400 py-16 text-lg">${data.Error || 'No movies found.'}</p>`;
     }

    } catch (error) {
        console.error("Movie search failed:", error);
        movieHub.innerHTML = `<p class="col-span-full text-center text-red-400 py-16 text-lg">Unable to connect to the movie service. Check your internet connection and try again.</p>`;
    }
}


function displayMovies(movies) {
    if (!Array.isArray(movies) || movies.length === 0) {
        movieHub.innerHTML = `
            <p class="col-span-full text-center text-zinc-400 py-16 text-lg">
                No movies found. Try another title.
            </p>
        `;
        return;
    }

    movieHub.innerHTML = movies.map((movie) => {
        const poster = movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : NO_POSTER;

        return `
            <article
                class="movie-card group cursor-pointer bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-red-600 transition duration-300 hover:-translate-y-1"
                data-imdb-id="${movie.imdbID}"
                tabindex="0"
                role="link"
                aria-label="View details for ${movie.Title}"
            >
                <div class="aspect-[2/3] overflow-hidden bg-zinc-800">
                    <img
                        src="${poster}"
                        alt="${movie.Title} poster"
                        class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='${NO_POSTER}'"
                    >
                </div>
                <div class="p-4">
                    <h2 class="text-white font-semibold text-lg line-clamp-2">${movie.Title}</h2>
                    <div class="flex justify-between items-center gap-2 mt-3">
                        <span class="text-zinc-400 text-sm">${movie.Year}</span>
                        <span class="text-xs uppercase text-red-400">${movie.Type || "movie"}</span>
                    </div>
                    <button type="button" class="mt-4 w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition">
                        View Details
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

function openMovieDetails(movieCard) {
    if (movieCard && movieCard.dataset.imdbId) {
        const imdbID = movieCard.dataset.imdbId;

       window.location.href = `./movie-details.html?id=${encodeURIComponent(imdbID)}`;
    } 
}

movieHub.addEventListener("click", (e) => {
    openMovieDetails(e.target.closest(".movie-card"));
});

movieHub.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        const movieCard = e.target.closest(".movie-card");
        if (movieCard) {
            e.preventDefault();
            openMovieDetails(movieCard);
        }
    }
});

let data = [
    {
        "Title": "Kill Bill: Vol. 1",
        "Year": "2003",
        "imdbID": "tt0266697",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZmMyYzJlZmYtY2I3NC00NjAyLTkyZWItZjdjZDI1YTYyYTEwXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"
    },
    {
        "Title": "Kill Bill: Vol. 2",
        "Year": "2004",
        "imdbID": "tt0378194",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BY2FiNzhiZTctNzU1Mi00NDkwLWExNDMtZTg0MjYyNzhkNWNkXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
        "Title": "To Kill a Mockingbird",
        "Year": "1962",
        "imdbID": "tt0056592",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZTlkYWU4MGEtZmQyYi00OWEzLTgzY2EtYzVjOTEzYzAyNTk1XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "A Time to Kill",
        "Year": "1996",
        "imdbID": "tt0117913",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYmNiYzY1N2ItZDZiNC00ZGMyLWJlZjktZDE1MDI3NDBlYjE5XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Sin City: A Dame to Kill For",
        "Year": "2014",
        "imdbID": "tt0458481",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjA5ODYwNjgxMF5BMl5BanBnXkFtZTgwMTcwNzAyMjE@._V1_SX300.jpg"
    },
    {
        "Title": "Licence to Kill",
        "Year": "1989",
        "imdbID": "tt0097742",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYjY3OWJkMjMtYTgwYS00MjJjLWE4M2ItOWVhOWMxNGM1NDk3XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "A View to a Kill",
        "Year": "1985",
        "imdbID": "tt0090264",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZjc3ZTJkZjUtM2E4Mi00YzA1LWJkZTAtM2U0OWUyYTE4YTFiXkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "3 Days to Kill",
        "Year": "2014",
        "imdbID": "tt2172934",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMzM0MjE0Nzg1N15BMl5BanBnXkFtZTgwODA4ODE4MDE@._V1_SX300.jpg"
    },
    {
        "Title": "Righteous Kill",
        "Year": "2008",
        "imdbID": "tt1034331",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTYwMjg3MjY3OV5BMl5BanBnXkFtZTcwNTc4MDU3MQ@@._V1_SX300.jpg"
    },
    {
        "Title": "Generation Kill",
        "Year": "2008",
        "imdbID": "tt0995832",
        "Type": "series",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTM2NjAxOTQzNl5BMl5BanBnXkFtZTcwMjk4NzU3MQ@@._V1_SX300.jpg"
    }
];

displayMovies(data);

if (hamburger && options) {
    hamburger.addEventListener("click", (e) => {
        e.stopPropagation();
        options.classList.toggle("hidden");
        options.classList.toggle("flex");
    });
}