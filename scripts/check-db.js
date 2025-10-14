const pool = require('../db');

(async () => {
  try {
    const [dbs] = await pool.query("SHOW DATABASES LIKE 'bloodconnect';");
    console.log('SHOW DATABASES result:', dbs);

    const [tables] = await pool.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'bloodconnect';");
    console.log('Tables in bloodconnect:', tables);

    const [users] = await pool.query("SELECT COUNT(*) as c FROM information_schema.tables WHERE table_schema='bloodconnect' AND table_name='users';");
    console.log('users table exists count:', users[0].c);

    // Try selecting first 5 rows from users if table exists
    if (users[0].c) {
      const [rows] = await pool.query('SELECT id, name, email, role, created_at FROM users LIMIT 5');
      console.log('Users rows (up to 5):', rows);
    }

    process.exit(0);
  } catch (err) {
    console.error('Check DB error:', err.message);
    process.exit(1);
  }
})();
