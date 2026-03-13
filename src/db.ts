import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('clinic.db');

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS appointments (
    id TEXT PRIMARY KEY,
    patient_name TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    symptoms TEXT,
    status TEXT DEFAULT 'confirmed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export interface Appointment {
  id: string;
  patient_name: string;
  date: string;
  time: string;
  symptoms: string;
  status: string;
}

export const appointmentRepo = {
  create: (appointment: Omit<Appointment, 'status'>) => {
    const stmt = db.prepare(`
      INSERT INTO appointments (id, patient_name, date, time, symptoms)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(appointment.id, appointment.patient_name, appointment.date, appointment.time, appointment.symptoms);
    return { id: appointment.id, status: 'success' };
  },

  getById: (id: string): Appointment | undefined => {
    const stmt = db.prepare('SELECT * FROM appointments WHERE id = ?');
    return stmt.get(id) as Appointment | undefined;
  },

  cancel: (id: string) => {
    const stmt = db.prepare("UPDATE appointments SET status = 'cancelled' WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  },

  getAll: (): Appointment[] => {
    const stmt = db.prepare('SELECT * FROM appointments ORDER BY created_at DESC');
    return stmt.all() as Appointment[];
  }
};
