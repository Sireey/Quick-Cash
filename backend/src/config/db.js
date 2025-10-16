import { createPool } from 'mysql2/promise';

export const pool = createPool({
  // Defaults align with docker-compose MySQL for smoother local dev
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'pass@word1',
  database: process.env.DB_NAME || 'atmdb',
  waitForConnections: true,
  connectionLimit: 10,
  multipleStatements: true
});


