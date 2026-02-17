import { Router } from "express";
import { getDb } from "../db.js";

const router = Router();

router.get("/dancing/:count?", (req, res) => {
  try {
    let { count } = req.params;

    // parse count and validate
    count = parseInt(count, 10);
    if (isNaN(count) || count < 1 || count > 20) {
      count = 20;
    }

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
      ORDER BY s.danceability DESC
      LIMIT ?
    `).all(count);

    // sqlite's json_object returns strings, so we need to parse them
    const parsedSongs = songs.map((song) => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));

    res.json(parsedSongs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/happy/:count?", (req, res) => {
  try {
    let { count } = req.params;

    // parse count and validate
    count = parseInt(count, 10);
    if (isNaN(count) || count < 1 || count > 20) {
      count = 20;
    }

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
      ORDER BY s.valence DESC
      LIMIT ?
    `).all(count);

    // sqlite's json_object returns strings, so we need to parse them
    const parsedSongs = songs.map((song) => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));

    res.json(parsedSongs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/coffee/:count?", (req, res) => {
  try {
    let { count } = req.params;

    // parse count and validate
    count = parseInt(count, 10);

    if (isNaN(count) || count < 1 || count > 20) {
      count = 20;
    }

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
      ORDER BY CASE WHEN s.acousticness = 0 THEN 0 ELSE s.liveness / s.acousticness END DESC
      LIMIT ?
    `).all(count);

    // sqlite's json_object returns strings, so we need to parse them
    const parsedSongs = songs.map((song) => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));

    res.json(parsedSongs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/studying/:count?", (req, res) => {
  try {
    let { count } = req.params;

    // parse count and validate
    count = parseInt(count, 10);

    if (isNaN(count) || count < 1 || count > 20) {
      count = 20;
    }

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
      ORDER BY s.energy * s.speechiness ASC
      LIMIT ?
    `).all(count);

    // sqlite's json_object returns strings, so we need to parse them
    const parsedSongs = songs.map((song) => ({
      ...song,
      artist: JSON.parse(song.artist),
      genre: JSON.parse(song.genre)
    }));

    res.json(parsedSongs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;