const imdbID = document.querySelector(".imdbID--para");
const movieContainer = document.querySelector(".movie__info");

const params = new URLSearchParams(window.location.search);
const movieId = params.get("movieId");
console.log(movieId);

imdbID.innerHTML = `Movie ID: ${movieId}`;

async function fetchMovieDetails() {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=e45154c6&i=${encodeURIComponent(movieId)}`
  );
  const data = await response.json();
  console.log(data);
  movieContainer.innerHTML = `<h3>
            ${data.Title}
        </h3>
        <img src="${data.Poster}" alt="">`;
}

fetchMovieDetails();

function goBack() {
  window.location.href = "/";
}
