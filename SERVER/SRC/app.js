const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');

const router = express.Router();

const PHONE_PATTERN = /^9[678][0-9]{8}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/register', async (req, res) => {
  const { fullName, email, phone, password, role, serviceGroup, category } = req.body;

  if (!fullName || !email || !phone || !password || !role) {
    return res.status(400).json({ message: 'Fill in all required fields.' });
  }

  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ message: 'Enter a valid email address.' });
  }

  if (!PHONE_PATTERN.test(phone)) {
    return res.status(400).json({ message: 'Enter a 10-digit mobile number starting with 96, 97 or 98.' });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters.' });
  }

  if (role !== 'customer' && role !== 'provider') {
    return res.status(400).json({ message: 'Choose customer or provider as the account type.' });
  }

  if (role === 'provider' && (!serviceGroup || !category)) {
    return res.status(400).json({ message: 'Providers must choose a service group and category.' });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      `INSERT INTO users (full_name, email, phone, password_hash, role, service_group, category)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName.trim(),
        email.trim().toLowerCase(),
        phone,
        passwordHash,
        role,
        role === 'provider' ? serviceGroup : null,
        role === 'provider' ? category : null,
      ]
    );

    res.status(201).json({
      message: 'Account created.',
      user: {
        id: result.insertId,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        role,
      },
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    console.error(error);
    res.status(500).json({ message: 'Could not create the account. Try again in a moment.' });
  }
});

module.exports = router;