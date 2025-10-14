const fetch = require('node-fetch');

(async () => {
  try {
    const res = await fetch('http://127.0.0.1:4000/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test Signup', email: 'testsignup@example.com', password: 'testpass', role: 'individual' })
    });
    const data = await res.json();
    console.log('Response status:', res.status);
    console.log('Response body:', data);
  } catch (err) {
    console.error('Signup request failed:', err.message);
  }
})();
