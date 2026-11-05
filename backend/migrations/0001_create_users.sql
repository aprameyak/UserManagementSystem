CREATE TABLE IF NOT EXISTS users (
  user_id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  age INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
