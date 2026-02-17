import express from "express";

import artistRoutes from "./routes/artists.js";
import genreRoutes from "./routes/genres.js";
import moodsRoutes from "./routes/moods.js";
import playlistRoutes from "./routes/playlists.js";
import songRoutes from "./routes/songs.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/artists", artistRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/mood", moodsRoutes);
app.use("/api/playlists", playlistRoutes);
app.use("/api/songs", songRoutes);

const testCases = `/api/artists
/api/artists/129
/api/artists/sdfjkhsdf
/api/artists/averages/129
/api/genres
/api/songs
/api/songs/sort/artist
/api/songs/sort/year
/api/songs/sort/duration
/api/songs/1010
/api/songs/sjdkfhsdkjf
/api/songs/search/begin/love
/api/songs/search/begin/sdjfhs
/api/songs/search/any/love
/api/songs/search/year/2017
/api/songs/search/year/2027
/api/songs/artist/149
/api/songs/artist/7834562
/api/songs/genre/115
/api/playlists
/api/playlists/3
/api/playlists/35362
/api/mood/dancing/5
/api/mood/dancing/500
/api/mood/dancing/ksdjf
/api/mood/happy/8
/api/mood/happy
/api/mood/coffee/10
/api/mood/studying/15`;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/`);
  testCases.split("\n").forEach((endpoint) => {
    console.log(`  Test: http://localhost:${PORT}${endpoint}`);
  });
});
