const { Pool } = require('pg');

class PlaylistsService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylistWithSongs(playlistId) {
    console.log(playlistId);
  }
}

module.exports = PlaylistsService;