const searchForm = document.getElementById("searchForm");

const searchInput = document.getElementById("searchInput");

const movieContainer = document.getElementById("movieContainer");

const message = document.getElementById("message");

const movieDetails = document.getElementById("movieDetails");

const clearBtn = document.getElementById("clearBtn");

const sortSelect = document.getElementById("sortSelect");

let currentMovies = [];



// Your OMDb API key


// Search for movies
searchForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        message.textContent = "Please enter a movie name.";
        return;
    }


   message.innerHTML = `
    <div class="loader"></div>
    <p>Searching for movies...</p>
`;

    movieContainer.innerHTML = "";


    try {

       const response = await fetch(
    `/api/movies?search=${encodeURIComponent(searchTerm)}`
);

        const data = await response.json();


        if (data.Response === "False") {

            message.textContent = data.Error;

            return;

        }


        message.textContent = `Found ${data.Search.length} movie(s).`;


        displayMovies(data.Search);


    } catch (error) {

        console.error(error);

        message.textContent =
            "Something went wrong. Please try again.";

    }

});


// Display movies
function displayMovies(movies) {

    currentMovies = movies;

    movieContainer.innerHTML = "";


    movies.forEach(function(movie) {

        const movieCard = document.createElement("div");

        movieCard.classList.add("movie-card");


        movieCard.innerHTML = `

            <img
                src="${movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Poster"
                }"
                alt="${movie.Title}"
            >

            <div class="movie-info">

                <h2>${movie.Title}</h2>

                <p>
                    <strong>Year:</strong>
                    ${movie.Year}
                </p>

                <p>
                    <strong>Type:</strong>
                    ${movie.Type}
                </p>

                <button
    class="details-btn"
    onclick="getMovieDetails('${movie.imdbID}')"
>
    View Details
</button>

            </div>

        `;


        movieContainer.appendChild(movieCard);

    });

}

async function getMovieDetails(imdbID) {

    movieDetails.innerHTML = "Loading movie details...";

    try {

       const response = await fetch(
    `/api/movie-details?id=${encodeURIComponent(imdbID)}`
);

        const movie = await response.json();

        if (movie.Response === "False") {

            movieDetails.textContent = movie.Error;

            return;
        }

        movieDetails.innerHTML = `

            <div class="details-card">

                <h2>${movie.Title}</h2>

                <p>
                    <strong>Released:</strong>
                    ${movie.Released}
                </p>

                <p>
                    <strong>Genre:</strong>
                    ${movie.Genre}
                </p>

                <p>
                    <strong>Runtime:</strong>
                    ${movie.Runtime}
                </p>

                <p>
                    <strong>IMDb Rating:</strong>
                    ⭐ ${movie.imdbRating}
                </p>

                <p>
                    <strong>Plot:</strong>
                    ${movie.Plot}
                </p>

                <button onclick="movieDetails.innerHTML = ''">
                    Close
                </button>

            </div>

        `;

    } catch (error) {

        console.error(error);

        movieDetails.textContent =
            "Unable to load movie details.";

    }

}

clearBtn.addEventListener("click", function() {

    searchInput.value = "";

    movieContainer.innerHTML = "";

    movieDetails.innerHTML = "";

    message.textContent = "";

});


async function loadPopularMovies() {

    message.innerHTML = `
        <div class="loader"></div>
        <p>Loading popular movies...</p>
    `;

    try {

      const response = await fetch(
    `/api/movies?search=Avengers`
);

        const data = await response.json();

        if (data.Response === "False") {

            message.textContent = data.Error;

            return;
        }

        message.textContent = "";

        displayMovies(data.Search);

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to load popular movies.";

    }

}

loadPopularMovies();


sortSelect.addEventListener("change", function() {

    let sortedMovies = [...currentMovies];

    if (sortSelect.value === "newest") {

        sortedMovies.sort(function(a, b) {
            return Number(b.Year) - Number(a.Year);
        });

    }

    if (sortSelect.value === "oldest") {

        sortedMovies.sort(function(a, b) {
            return Number(a.Year) - Number(b.Year);
        });

    }

    displayMovies(sortedMovies);

});
