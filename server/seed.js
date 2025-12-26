const pool = require('./db');
const bcrypt = require('bcrypt');

async function run() {
  try {
    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255),
        role ENUM('individual','hospital','bloodbank'),
        phone VARCHAR(20),
        address VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=INNODB;
    `);

    // Create requests table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS requests (
        id INT PRIMARY KEY AUTO_INCREMENT,
        requester_id INT,
        requester_name VARCHAR(100),
        role ENUM('individual','hospital','bloodbank'),
        blood_type VARCHAR(5),
        urgency ENUM('normal','emergency') DEFAULT 'normal',
        phone VARCHAR(20),
        whatsapp VARCHAR(20),
        address VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (requester_id) REFERENCES users(id) ON DELETE SET NULL
      ) ENGINE=INNODB;
    `);

    // Insert default users if not exist
    const defaults = [
      { name: 'Hospital Test', email: 'hospital@test.com', password: 'hospital123', role: 'hospital' },
      { name: 'Bloodbank Test', email: 'bloodbank@test.com', password: 'bloodbank123', role: 'bloodbank' },
      { name: 'Individual Test', email: 'individual@test.com', password: 'individual123', role: 'individual' }
    ];

    for (const u of defaults) {
      const [rows] = await pool.query('SELECT id FROM users WHERE email = ?', [u.email]);
      if (!rows.length) {
        const hashed = await bcrypt.hash(u.password, 10);
        await pool.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [u.name, u.email, hashed, u.role]);
        console.log('Inserted', u.email);
      } else {
        console.log('Already exists', u.email);
      }
    }

    console.log('Seed complete');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
