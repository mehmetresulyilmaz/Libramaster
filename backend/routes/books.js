const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const Book = require('../models/Book');
const User = require('../models/User');

// @route   POST api/books
// @desc    Add a new book
// @access  Private (Admin)
router.post('/', [auth, adminAuth], async (req, res) => {
  const { title, author, publishedYear } = req.body;
  try {
    const newBook = new Book({ title, author, publishedYear });
    const book = await newBook.save();
    res.json(book);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/books
// @desc    Get all books
// @access  Private (Authenticated Users)
router.get('/', auth, async (req, res) => {
  try {
    const books = await Book.find().sort({ title: 1 });
    res.json(books);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/books/:id
// @desc    Update a book
// @access  Private (Admin)
router.put('/:id', [auth, adminAuth], async (req, res) => {
  const { title, author, publishedYear } = req.body;
  const bookFields = { title, author, publishedYear };

  try {
    let book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });

    book = await Book.findByIdAndUpdate(req.params.id, { $set: bookFields }, { new: true });
    res.json(book);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/books/:id
// @desc    Delete a book
// @access  Private (Admin)
router.delete('/:id', [auth, adminAuth], async (req, res) => {
  try {
    let book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });

    await Book.findByIdAndRemove(req.params.id);
    res.json({ msg: 'Book removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
