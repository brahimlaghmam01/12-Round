-- MySQL Schema for Gym Flow
-- Run: mysql -u root gym_flow < schema.sql

CREATE DATABASE IF NOT EXISTS gym_flow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gym_flow;

CREATE TABLE IF NOT EXISTS inscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  goal VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  session_type VARCHAR(20) NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  goal VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Migration for existing DBs:
ALTER TABLE IF EXISTS reservations ADD COLUMN IF NOT EXISTS goal VARCHAR(100);



