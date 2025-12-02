const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const db = require('../config/database');

// @route   GET /api/alumni
// @desc    Get all alumni
// @access  Public
router.get('/', (req, res) => {
  try {
    const query = `
      SELECT u.id, u.name, u.email, u.role, u.created_at,
             a.graduation_year, a.degree, a.major, a.current_company, 
             a.position, a.bio, a.profile_picture, a.linkedin_url, a.github_url
      FROM users u
      LEFT JOIN alumni_profiles a ON u.id = a.user_id
      WHERE u.role = 'alumni'
      ORDER BY u.name
    `;

    db.all(query, [], (err, rows) => {
      if (err) {
        throw err;
      }
      res.json(rows);
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/alumni/:id
// @desc    Get alumni by ID
// @access  Public
router.get('/:id', (req, res) => {
  try {
    const query = `
      SELECT u.id, u.name, u.email, u.role, u.created_at,
             a.graduation_year, a.degree, a.major, a.current_company, 
             a.position, a.bio, a.profile_picture, a.linkedin_url, a.github_url
      FROM users u
      LEFT JOIN alumni_profiles a ON u.id = a.user_id
      WHERE u.id = ? AND u.role = 'alumni'
    `;

    db.get(query, [req.params.id], (err, row) => {
      if (err) {
        throw err;
      }
      if (!row) {
        return res.status(404).json({ message: 'Alumni not found' });
      }
      res.json(row);
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/alumni/profile
// @desc    Create or update alumni profile
// @access  Private
router.put('/profile', protect, (req, res) => {
  try {
    const {
      graduation_year,
      degree,
      major,
      current_company,
      position,
      bio,
      profile_picture,
      linkedin_url,
      github_url
    } = req.body;

    // Check if profile exists
    db.get('SELECT * FROM alumni_profiles WHERE user_id = ?', [req.user.id], (err, profile) => {
      if (err) {
        throw err;
      }

      if (profile) {
        // Update existing profile
        const updateQuery = `
          UPDATE alumni_profiles 
          SET graduation_year = ?, degree = ?, major = ?, current_company = ?, 
              position = ?, bio = ?, profile_picture = ?, linkedin_url = ?, github_url = ?
          WHERE user_id = ?
        `;
        
        db.run(
          updateQuery,
          [
            graduation_year,
            degree,
            major,
            current_company,
            position,
            bio,
            profile_picture,
            linkedin_url,
            github_url,
            req.user.id
          ],
          function(err) {
            if (err) {
              throw err;
            }
            res.json({ message: 'Profile updated successfully' });
          }
        );
      } else {
        // Create new profile
        const insertQuery = `
          INSERT INTO alumni_profiles 
          (user_id, graduation_year, degree, major, current_company, position, bio, profile_picture, linkedin_url, github_url)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        db.run(
          insertQuery,
          [
            req.user.id,
            graduation_year,
            degree,
            major,
            current_company,
            position,
            bio,
            profile_picture,
            linkedin_url,
            github_url
          ],
          function(err) {
            if (err) {
              throw err;
            }
            res.status(201).json({ message: 'Profile created successfully' });
          }
        );
      }
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/alumni/me/profile
// @desc    Get current user's alumni profile
// @access  Private
router.get('/me/profile', protect, (req, res) => {
  try {
    const query = `
      SELECT u.id, u.name, u.email, u.role, u.created_at,
             a.graduation_year, a.degree, a.major, a.current_company, 
             a.position, a.bio, a.profile_picture, a.linkedin_url, a.github_url
      FROM users u
      LEFT JOIN alumni_profiles a ON u.id = a.user_id
      WHERE u.id = ?
    `;

    db.get(query, [req.user.id], (err, row) => {
      if (err) {
        throw err;
      }
      if (!row) {
        return res.status(404).json({ message: 'Profile not found' });
      }
      res.json(row);
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
