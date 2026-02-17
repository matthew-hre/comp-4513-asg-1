import { Router } from "express";
import { getDb } from "../db.js";

const router = Router();

router.get("/", (_req, res) => {
  try {
    const db = getDb();
    const songs = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      ORDER BY s.title ASC
    `).all();

    // sqlite's json_object returns strings, so we need to parse them
    const parsed = songs.map(song => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));
    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/sort/:order", (req, res) => {
  try {
    const { order } = req.params;
    const validOrders = ["id", "title", "artist", "genre", "year", "duration"];

    if (!validOrders.includes(order)) {
      return res.status(400).json({ error: `Invalid sort order. Must be one of: ${validOrders.join(", ")}` });
    }

    const db = getDb();
    const orderByMap = {
      id: "s.song_id",
      title: "s.title",
      artist: "a.artist_name",
      genre: "g.genre_name",
      year: "s.year",
      duration: "s.duration"
    };

    const songs = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      ORDER BY ${orderByMap[order]} ASC
    `).all();

    // sqlite's json_object returns strings, so we need to parse them
    const parsed = songs.map(song => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));
    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/artist/:id", (req, res) => {
  try {
    const { id } = req.params;

    const db = getDb();

    const artist = db.query(`SELECT artist_id FROM artists WHERE artist_id = ?`).get(id);
    if (!artist) {
      return res.status(404).json({ error: `No artist found with id ${id}` });
    }

    const songs = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      WHERE s.artist_id = ?
      ORDER BY s.title ASC
    `).all(id);

    // sqlite's json_object returns strings, so we need to parse them
    const parsed = songs.map(song => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));

    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/genre/:id", (req, res) => {
  try {
    const { id } = req.params;

    const db = getDb();

    const genre = db.query(`SELECT genre_id FROM genres WHERE genre_id = ?`).get(id);
    if (!genre) {
      return res.status(404).json({ error: `No genre found with id ${id}` });
    }

    const songs = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      WHERE s.genre_id = ?
      ORDER BY s.title ASC
    `).all(id);

    // sqlite's json_object returns strings, so we need to parse them
    const parsed = songs.map(song => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));

    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/search/begin/:substring", (req, res) => {
  try {
    const { substring } = req.params;

    const db = getDb();
    const songs = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      WHERE s.title LIKE ?
      ORDER BY s.title ASC
    `).all(`${substring}%`);

    if (songs.length === 0) {
      return res.status(404).json({ error: `No songs found beginning with "${substring}"` });
    }

    const parsed = songs.map(song => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));
    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/search/any/:substring", (req, res) => {
  try {
    const { substring } = req.params;

    const db = getDb();
    const songs = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      WHERE s.title LIKE ?
      ORDER BY s.title ASC
    `).all(`%${substring}%`);

    if (songs.length === 0) {
      return res.status(404).json({ error: `No songs found containing "${substring}"` });
    }

    const parsed = songs.map(song => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));
    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/search/year/:year", (req, res) => {
  try {
    const { year } = req.params;

    const db = getDb();
    const songs = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      WHERE s.year = ?
      ORDER BY s.title ASC
    `).all(year);

    if (songs.length === 0) {
      return res.status(404).json({ error: `No songs found for year ${year}` });
    }

    const parsed = songs.map(song => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));
    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;

    const db = getDb();
    const song = db.query(`
      SELECT
        s.song_id,
        s.title,
        s.year,
        s.bpm,
        s.energy,
        s.danceability,
        s.loudness,
        s.liveness,
        s.valence,
        s.duration,
        s.acousticness,
        s.speechiness,
        s.popularity,
        json_object('artist_id', a.artist_id, 'artist_name', a.artist_name) as artist,
        json_object('genre_id', g.genre_id, 'genre_name', g.genre_name) as genre
      FROM songs s
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      WHERE s.song_id = ?
    `).get(id);

    if (!song) {
      return res.status(404).json({ error: `No song found with id ${id}` });
    }

    const parsed = {
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    };

    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
