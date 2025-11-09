const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const User = require('../models/User');
const Book = require('../models/Book');

// @route   GET api/members
// @desc    Get all members
// @access  Private (Admin)
router.get('/', [auth, adminAuth], async (req, res) => {
  try {
    const members = await User.find({ role: 'member' }).select('-password');
    res.json(members);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/members/borrow/:bookId/:memberId
// @desc    Borrow a book
// @access  Private (Admin)
router.put('/borrow/:bookId/:memberId', [auth, adminAuth], async (req, res) => {
    try {
        const book = await Book.findById(req.params.bookId);
        const member = await User.findById(req.params.memberId);

        if (!book || !member) {
            return res.status(404).json({ msg: 'Book or member not found' });
        }

        if (!book.isAvailable) {
            return res.status(400).json({ msg: 'Book is not available' });
        }

        book.isAvailable = false;
        book.borrowedBy = member.id;
        await book.save();

        res.json(book);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/members/return/:bookId
// @desc    Return a book
// @access  Private (Admin)
router.put('/return/:bookId', [auth, adminAuth], async (req, res) => {
    try {
        const book = await Book.findById(req.params.bookId);

        if (!book) {
            return res.status(404).json({ msg: 'Book not found' });
        }

        if (book.isAvailable) {
            return res.status(400).json({ msg: 'Book was not borrowed' });
        }

        book.isAvailable = true;
        book.borrowedBy = null;
        await book.save();

        res.json(book);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;
