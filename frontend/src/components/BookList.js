import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button,
  Dialog, DialogActions, DialogContent, DialogTitle, TextField,
} from '@mui/material';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', author: '', publishedYear: '' });
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/books', {
        headers: { 'x-auth-token': token }
      });
      setBooks(res.data);
    } catch (error) {
      console.error("Error fetching books", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleOpen = (book = null) => {
    setEditingBook(book);
    setFormData(book ? { title: book.title, author: book.author, publishedYear: book.publishedYear } : { title: '', author: '', publishedYear: '' });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingBook(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem('token');
    try {
      if (editingBook) {
        await axios.put(`/api/books/${editingBook._id}`, formData, {
          headers: { 'x-auth-token': token }
        });
      } else {
        await axios.post('/api/books', formData, {
          headers: { 'x-auth-token': token }
        });
      }
      fetchBooks();
      handleClose();
    } catch (error) {
      console.error("Error saving book", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/books/${id}`, {
        headers: { 'x-auth-token': token }
      });
      fetchBooks();
    } catch (error) {
      console.error("Error deleting book", error);
    }
  };

  return (
    <>
      <Button variant="contained" onClick={() => handleOpen()}>Add New Book</Button>
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Author</TableCell>
              <TableCell>Published Year</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {books.map((book) => (
              <TableRow key={book._id}>
                <TableCell>{book.title}</TableCell>
                <TableCell>{book.author}</TableCell>
                <TableCell>{book.publishedYear}</TableCell>
                <TableCell>{book.isAvailable ? 'Available' : 'Borrowed'}</TableCell>
                <TableCell>
                  <Button onClick={() => handleOpen(book)}>Edit</Button>
                  <Button onClick={() => handleDelete(book._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" name="title" label="Title" type="text" fullWidth value={formData.title} onChange={handleChange} />
          <TextField margin="dense" name="author" label="Author" type="text" fullWidth value={formData.author} onChange={handleChange} />
          <TextField margin="dense" name="publishedYear" label="Published Year" type="number" fullWidth value={formData.publishedYear} onChange={handleChange} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BookList;
