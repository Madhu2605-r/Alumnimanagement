const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const db = require('../config/database');

// @route   GET /api/events
// @desc    Get all events
// @access  Public
router.get('/', (req, res) => {
  try {
    const query = `
      SELECT e.*, u.name as organizer_name 
      FROM events e
      JOIN users u ON e.created_by = u.id
      WHERE e.event_date >= datetime('now')
      ORDER BY e.event_date ASC
    `;

    db.all(query, [], (err, events) => {
      if (err) {
        throw err;
      }
      res.json(events);
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/events/past
// @desc    Get past events
// @access  Public
router.get('/past', (req, res) => {
  try {
    const query = `
      SELECT e.*, u.name as organizer_name 
      FROM events e
      JOIN users u ON e.created_by = u.id
      WHERE e.event_date < datetime('now')
      ORDER BY e.event_date DESC
    `;

    db.all(query, [], (err, events) => {
      if (err) {
        throw err;
      }
      res.json(events);
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/events/:id
// @desc    Get event by ID
// @access  Public
router.get('/:id', (req, res) => {
  try {
    const query = `
      SELECT e.*, u.name as organizer_name,
             (SELECT COUNT(*) FROM event_registrations WHERE event_id = e.id) as registration_count
      FROM events e
      JOIN users u ON e.created_by = u.id
      WHERE e.id = ?
    `;

    db.get(query, [req.params.id], (err, event) => {
      if (err) {
        throw err;
      }
      if (!event) {
        return res.status(404).json({ message: 'Event not found' });
      }
      res.json(event);
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/events
// @desc    Create a new event
// @access  Private
router.post('/', protect, (req, res) => {
  try {
    const { title, description, event_date, location } = req.body;

    // Validation
    if (!title || !event_date) {
      return res.status(400).json({ message: 'Title and event date are required' });
    }

    const query = `
      INSERT INTO events (title, description, event_date, location, created_by)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.run(
      query,
      [title, description, event_date, location, req.user.id],
      function (err) {
        if (err) {
          throw err;
        }
        
        // Get the created event
        db.get(
          'SELECT e.*, u.name as organizer_name FROM events e JOIN users u ON e.created_by = u.id WHERE e.id = ?',
          [this.lastID],
          (err, event) => {
            if (err) {
              throw err;
            }
            res.status(201).json(event);
          }
        );
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/events/:id
// @desc    Update an event
// @access  Private
router.put('/:id', protect, (req, res) => {
  try {
    const { title, description, event_date, location } = req.body;

    // Check if event exists and user is the creator
    db.get(
      'SELECT * FROM events WHERE id = ?',
      [req.params.id],
      (err, event) => {
        if (err) {
          throw err;
        }
        if (!event) {
          return res.status(404).json({ message: 'Event not found' });
        }
        if (event.created_by !== req.user.id) {
          return res.status(403).json({ message: 'Not authorized to update this event' });
        }

        // Update event
        const query = `
          UPDATE events 
          SET title = ?, description = ?, event_date = ?, location = ?
          WHERE id = ?
        `;

        db.run(
          query,
          [title, description, event_date, location, req.params.id],
          function (err) {
            if (err) {
              throw err;
            }
            res.json({ message: 'Event updated successfully' });
          }
        );
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE /api/events/:id
// @desc    Delete an event
// @access  Private
router.delete('/:id', protect, (req, res) => {
  try {
    // Check if event exists and user is the creator
    db.get(
      'SELECT * FROM events WHERE id = ?',
      [req.params.id],
      (err, event) => {
        if (err) {
          throw err;
        }
        if (!event) {
          return res.status(404).json({ message: 'Event not found' });
        }
        if (event.created_by !== req.user.id) {
          return res.status(403).json({ message: 'Not authorized to delete this event' });
        }

        // Delete event registrations first (due to foreign key constraint)
        db.run(
          'DELETE FROM event_registrations WHERE event_id = ?',
          [req.params.id],
          function (err) {
            if (err) {
              throw err;
            }

            // Then delete the event
            db.run('DELETE FROM events WHERE id = ?', [req.params.id], function (err) {
              if (err) {
                throw err;
              }
              res.json({ message: 'Event deleted successfully' });
            });
          }
        );
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/events/:id/register
// @desc    Register for an event
// @access  Private
router.post('/:id/register', protect, (req, res) => {
  try {
    // Check if event exists
    db.get('SELECT * FROM events WHERE id = ?', [req.params.id], (err, event) => {
      if (err) {
        throw err;
      }
      if (!event) {
        return res.status(404).json({ message: 'Event not found' });
      }

      // Check if already registered
      db.get(
        'SELECT * FROM event_registrations WHERE event_id = ? AND user_id = ?',
        [req.params.id, req.user.id],
        (err, registration) => {
          if (err) {
            throw err;
          }
          if (registration) {
            return res.status(400).json({ message: 'Already registered for this event' });
          }

          // Register for event
          db.run(
            'INSERT INTO event_registrations (event_id, user_id) VALUES (?, ?)',
            [req.params.id, req.user.id],
            function (err) {
              if (err) {
                throw err;
              }
              res.status(201).json({ message: 'Successfully registered for the event' });
            }
          );
        }
      );
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE /api/events/:id/register
// @desc    Cancel event registration
// @access  Private
router.delete('/:id/register', protect, (req, res) => {
  try {
    db.run(
      'DELETE FROM event_registrations WHERE event_id = ? AND user_id = ?',
      [req.params.id, req.user.id],
      function (err) {
        if (err) {
          throw err;
        }
        if (this.changes === 0) {
          return res.status(404).json({ message: 'Registration not found' });
        }
        res.json({ message: 'Registration cancelled successfully' });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/events/:id/registrations
// @desc    Get event registrations
// @access  Private (Admin or event creator)
router.get('/:id/registrations', protect, (req, res) => {
  try {
    // Check if user is admin or event creator
    db.get(
      'SELECT created_by FROM events WHERE id = ?',
      [req.params.id],
      (err, event) => {
        if (err) {
          throw err;
        }
        if (!event) {
          return res.status(404).json({ message: 'Event not found' });
        }
        
        if (req.user.role !== 'admin' && event.created_by !== req.user.id) {
          return res.status(403).json({ message: 'Not authorized to view registrations' });
        }

        // Get registrations
        const query = `
          SELECT u.id, u.name, u.email, er.registration_date, er.status
          FROM event_registrations er
          JOIN users u ON er.user_id = u.id
          WHERE er.event_id = ?
          ORDER BY er.registration_date DESC
        `;

        db.all(query, [req.params.id], (err, registrations) => {
          if (err) {
            throw err;
          }
          res.json(registrations);
        });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
