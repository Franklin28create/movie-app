// API 1: "https://www.omdbapi.com/?i=tt3896198&apikey=e45154c6"

// data.results.map(item => console.log(item.name));

const moviesContainer = document.querySelector(".movies__container");
let searchValue = "";

function setSearchValue(event) {
  searchValue = event.target.value;
}

function rerouteToMovieDetails(movieId) {
  window.location.href = `/movies.html?movieId=${movieId}`;
}

async function fetchMovies() {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=e45154c6&s=${encodeURIComponent(
      searchValue
    )}`
  );
  const data = await response.json();
  const movieData = data.Search;
  console.log(movieData);
  moviesContainer.innerHTML = movieData
    .map(
      (movie) => `
    <li class="movie" onclick="rerouteToMovieDetails('${movie.imdbID}')">
    <p class="movie__title">${movie.Title}</p>
    <img src="${movie.Poster}" alt="${movie.Title} Poster" class="movie__poster"/>
    </li>`
    )
    .join("");
}
