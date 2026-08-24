const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 3000;


// Serve the frontend files
app.use(express.static(path.join(__dirname, "..")));


// Movie search API
app.get("/api/movies", async function (req, res) {

    const search = req.query.search;

    if (!search) {
        return res.status(400).json({
            error: "Please provide a movie search."
        });
    }


    try {

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${encodeURIComponent(search)}`
        );


        const data = await response.json();


        res.json(data);


    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Unable to fetch movie data."
        });

    }

});

// Movie details API
app.get("/api/movie-details", async function (req, res) {

    const imdbID = req.query.id;

    if (!imdbID) {
        return res.status(400).json({
            error: "Please provide a movie ID."
        });
    }

    try {

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`
        );

        const data = await response.json();

        res.json(data);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Unable to fetch movie details."
        });

    }

});


app.listen(PORT, function () {

    console.log(`Movie Search App running at http://localhost:${PORT}`);

});