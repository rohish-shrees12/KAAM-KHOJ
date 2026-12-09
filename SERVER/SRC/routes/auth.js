const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../../db');


router.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, password, role, serviceGroup, category } = req.body;

    if (!fullName || !email || !phone || !password || !role) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    const [existingUsers] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'Email is already registered.' });
    }

  
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    
    const [result] = await db.query(
      'INSERT INTO users (full_name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)',
      [fullName, email, phone, hashedPassword, role]
    );

    
    res.status(201).json({ 
      message: 'User registered successfully!', 
      userId: result.insertId,
      role: role
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

module.exports = router;