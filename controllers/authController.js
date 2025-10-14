const pool = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SALT_ROUNDS = 10;

// In-memory fallback store used when DB is unreachable. Passwords are hashed.
const fallbackUsers = [];
// Pre-seed with the same defaults used in seed.js
(async () => {
  try {
    const h1 = await bcrypt.hash('hospital123', SALT_ROUNDS);
    const h2 = await bcrypt.hash('bloodbank123', SALT_ROUNDS);
    const h3 = await bcrypt.hash('individual123', SALT_ROUNDS);
    fallbackUsers.push({ id: 1, name: 'Hospital Test', email: 'hospital@test.com', password: h1, role: 'hospital', created_at: new Date() });
    fallbackUsers.push({ id: 2, name: 'Bloodbank Test', email: 'bloodbank@test.com', password: h2, role: 'bloodbank', created_at: new Date() });
    fallbackUsers.push({ id: 3, name: 'Individual Test', email: 'individual@test.com', password: h3, role: 'individual', created_at: new Date() });
  } catch (e) {
    // ignore
  }
})();

function isDbErrorUnreachable(err) {
  if (!err) return false;
  const m = (err.message || '').toLowerCase();
  return err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND' || m.includes('unknown database') || m.includes('getaddrinfo');
}

exports.signup = async (req, res) => {
  const { name, email, password, phone, address, role } = req.body;
  if (!name || !email || !password || !role) return res.status(400).json({ message: 'Missing fields' });

  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(409).json({ message: 'Account already exists' });

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role, phone, address) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, hashed, role, phone || null, address || null]
    );

    const user = { id: result.insertId, name, email, role };
    res.status(201).json({ message: 'User created', user });
  } catch (err) {
    console.error('DB signup error:', err.message || err);
    // Fallback: if DB is unreachable, store in-memory so app remains usable
    if (isDbErrorUnreachable(err)) {
      const exists = fallbackUsers.find(u => u.email === email);
      if (exists) return res.status(409).json({ message: 'Account already exists (fallback)' });
      const hashed = await bcrypt.hash(password, SALT_ROUNDS);
      const id = fallbackUsers.length ? Math.max(...fallbackUsers.map(u => u.id)) + 1 : 1;
      const user = { id, name, email, password: hashed, role, phone: phone || null, address: address || null, created_at: new Date() };
      fallbackUsers.push(user);
      return res.status(201).json({ message: 'User created (fallback)', user: { id: user.id, name, email, role } });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) return res.status(400).json({ message: 'Missing fields' });

  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });

    const user = rows[0];
    if (user.role !== role) return res.status(401).json({ message: 'Role mismatch' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error('DB login error:', err.message || err);
    // Fallback to in-memory users when DB is unreachable
    if (isDbErrorUnreachable(err)) {
      const user = fallbackUsers.find(u => u.email === email);
      if (!user) return res.status(401).json({ message: 'Invalid credentials (fallback)' });
      if (user.role !== role) return res.status(401).json({ message: 'Role mismatch (fallback)' });
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ message: 'Invalid credentials (fallback)' });
      const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
      return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    }
    res.status(500).json({ message: 'Server error' });
  }
};
