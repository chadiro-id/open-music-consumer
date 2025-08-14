const { Pool } = require('pg');

class PlaylistsService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylistWithSongs(playlistId) {
    const query = {
      text: `
      SELECT
        p.id,
        p.name,
        COALESCE(
          JSON_AGG(
            JSONB_BUILD_OBJECT(
              'id', s.id,
              'title', s.title,
              'performer', s.performer
            )
          ), '[]'::json
        ) AS songs
      FROM playlists p
      LEFT JOIN playlist_songs ps ON ps.playlist_id = p.id
      LEFT JOIN songs s ON s.id = ps.song_id
      WHERE p.id = $1
      GROUP BY p.id;
      `,
      values: [playlistId],
    };

    const result = await this._pool.query(query);

    return {
      playlist: result.rows[0],
    };
  }
}

module.exports = PlaylistsService;