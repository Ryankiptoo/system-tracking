const express = require('express');
const router = express.Router();
const db = require('../db');
const sendNotification = require('../sendNotification'); // see below

// Create request
router.post('/', (req, res) => {
  const { requester_name, department, category, description } = req.body;
  const sql = `INSERT INTO requests (requester_name, department, category, description) VALUES (?,?,?,?)`;
  db.run(sql, [requester_name, department, category, description], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    const id = this.lastID;
    // Send notification (async, non-blocking)
    sendNotification({ id, requester_name, department, category, description });
    db.get(`SELECT * FROM requests WHERE id = ?`, [id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json(row);
    });
  });
});

// List all requests
router.get('/', (req, res) => {
  const sql = `SELECT * FROM requests ORDER BY created_at DESC`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Update status (e.g., mark resolved)
router.patch('/:id/status', (req, res) => {
  const id = req.params.id;
  const { status } = req.body;
  const updated_at = new Date().toISOString();
  const resolved_at = status === 'Resolved' ? new Date().toISOString() : null;
  const sql = `UPDATE requests SET status = ?, updated_at = ?, resolved_at = ? WHERE id = ?`;
  db.run(sql, [status, updated_at, resolved_at, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get(`SELECT * FROM requests WHERE id = ?`, [id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    });
  });
});

module.exports = router;
