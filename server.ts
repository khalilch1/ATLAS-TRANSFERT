import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import { randomUUID } from 'crypto';

const db = new Database('database.sqlite');

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS reservations (
    id TEXT PRIMARY KEY,
    customerName TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    passengers INTEGER NOT NULL,
    direction TEXT NOT NULL,
    flightNumber TEXT,
    vehicleId TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    assignedCompany TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/reservations', (req, res) => {
    const stmt = db.prepare('SELECT * FROM reservations ORDER BY createdAt DESC');
    const reservations = stmt.all();
    res.json(reservations);
  });

  app.post('/api/reservations', (req, res) => {
    const {
      customerName,
      whatsapp,
      date,
      time,
      passengers,
      direction,
      flightNumber,
      vehicleId
    } = req.body;

    const id = randomUUID();
    const stmt = db.prepare(`
      INSERT INTO reservations (id, customerName, whatsapp, date, time, passengers, direction, flightNumber, vehicleId, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    `);

    stmt.run(id, customerName, whatsapp, date, time, passengers, direction, flightNumber, vehicleId);
    
    res.status(201).json({ id, message: 'Reservation created successfully' });
  });

  app.patch('/api/reservations/:id/assign', (req, res) => {
    const { id } = req.params;
    const { company } = req.body;

    const stmt = db.prepare(`
      UPDATE reservations 
      SET assignedCompany = ?, status = 'assigned'
      WHERE id = ?
    `);

    stmt.run(company, id);
    res.json({ message: 'Reservation assigned successfully' });
  });

  app.patch('/api/reservations/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const stmt = db.prepare(`
      UPDATE reservations 
      SET status = ?
      WHERE id = ?
    `);

    stmt.run(status, id);
    res.json({ message: 'Reservation status updated successfully' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
