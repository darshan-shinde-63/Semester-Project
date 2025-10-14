const pool = require('../db');

exports.createRequest = async (req, res) => {
  const { blood_type, urgency, whatsapp, phone, address } = req.body;
  const requester_id = req.user.id;

  if (!blood_type || !urgency) return res.status(400).json({ message: 'Missing fields' });

  try {
    // Fetch requester name and role
    const [rows] = await pool.query('SELECT name, role FROM users WHERE id = ?', [requester_id]);
    if (!rows.length) return res.status(400).json({ message: 'Requester not found' });
    const requester = rows[0];

    const [result] = await pool.query(
      'INSERT INTO requests (requester_id, requester_name, role, blood_type, urgency, phone, whatsapp, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [requester_id, requester.name, requester.role, blood_type, urgency, phone || null, whatsapp || null, address || null]
    );

    res.status(201).json({ message: 'Request created', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getVisible = async (req, res) => {
  const role = req.params.role;
  if (!role) return res.status(400).json({ message: 'Role required' });

  try {
    let whereClause = '';
    if (role === 'hospital') {
      whereClause = "WHERE role = 'individual'";
    } else if (role === 'bloodbank') {
      whereClause = "WHERE role IN ('individual','hospital')";
    } else if (role === 'individual') {
      whereClause = "WHERE role IN ('hospital','bloodbank')";
    } else {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const [rows] = await pool.query(
      `SELECT id, requester_name, role as requester_role, blood_type, urgency, phone, whatsapp, address, created_at FROM requests ${whereClause} ORDER BY (urgency='emergency') DESC, created_at DESC`
    );

    res.json(rows.map(r => ({
      id: r.id,
      requester_name: r.requester_name,
      role: r.requester_role,
      blood_type: r.blood_type,
      urgency_level: r.urgency,
      contact_number: r.phone,
      whatsapp_number: r.whatsapp,
      address: r.address,
      timestamp: r.created_at
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
