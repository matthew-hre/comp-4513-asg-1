import { Router } from "express";
import { getDb } from "../db.js";

const router = Router();

router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;

    const db = getDb();
    const songs = db.query(`
      SELECT 
        p.playlist_id as playlist,
        s.song_id,
        s.title,
        a.artist_name,
        g.genre_name,
        s.year
      FROM playlists p
      INNER JOIN songs s ON p.song_id = s.song_id
      INNER JOIN artists a ON s.artist_id = a.artist_id
      INNER JOIN genres g ON s.genre_id = g.genre_id
      WHERE p.playlist_id = ?
    `).all(id);

    if (songs.length === 0) {
      return res.status(404).json({ error: `No playlist found with id ${id}` });
    }

    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
