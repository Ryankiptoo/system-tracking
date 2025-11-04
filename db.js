const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./requests.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    requester_name TEXT NOT NULL,
    department TEXT,
    category TEXT,
    description TEXT,
    status TEXT DEFAULT 'Pending',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT,
    resolved_at TEXT
  )`);
});

module.exports = db;
