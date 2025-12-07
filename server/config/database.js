const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'amazon_optimizer',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = null;

const getPool = () => {
  if (!pool) {
    pool = mysql.createPool(dbConfig);
  }
  return pool;
};

const initializeDatabase = async () => {
  try {
    // First, create database if it doesn't exist
    const tempConfig = { ...dbConfig };
    delete tempConfig.database;
    const tempPool = mysql.createPool(tempConfig);
    
    await tempPool.execute(`CREATE DATABASE IF NOT EXISTS ${dbConfig.database}`);
    await tempPool.end();
    
    // Now create the pool with the database
    pool = mysql.createPool(dbConfig);
    
    // Create table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS optimizations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        asin VARCHAR(20) NOT NULL,
        original_title TEXT,
        optimized_title TEXT,
        original_bullets TEXT,
        optimized_bullets TEXT,
        original_description TEXT,
        optimized_description TEXT,
        keywords TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_asin (asin),
        INDEX idx_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
  }
};

module.exports = {
  getPool,
  initializeDatabase
};

