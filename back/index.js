const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.get('/', (req, res) => {
    res.send("Movie List");
})

app.get("/api/movies", (req, res) => {
    const movie = [
        {id: 1, name: "The Fast and the Furious", poster: "/F1.jpg"},
        {id: 2, name: "2Fast 2Furious", poster: "/F2.jpg"},
        {id: 3, name: "The Fast and the Furious: Tokyo Drift", poster: "/F3.jpg"},
        {id: 4, name: "Fast & Furious", poster: "/F4.jpg"},
        {id: 5, name: "Fast Five", poster: "/F5.jpg"},
        {id: 6, name: "Fast and Furious 6", poster: "/F6.jpg"},
        {id: 7, name: "Furious 7", poster: "/F7.jpg"},
        {id: 8, name: "The Fate and the Furious", poster: "/F8.jpg"},
        {id: 9, name: "F9", poster: "/F9.jpg"},
        {id: 10, name: " Fast X", poster: "/F10.jpg"},
    ];
    res.json(movie);
})

app.listen(3000, () => console.log("Listening on port 3000"));