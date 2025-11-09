import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import jwt_decode from 'jwt-decode';
import { Container, Typography, Button } from '@mui/material';
import BookList from '../components/BookList';
import MemberList from '../components/MemberList';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded = jwt_decode(token);
      if (decoded.user.role !== 'admin') {
        navigate('/login');
      } else {
        setUser(decoded.user);
      }
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4, mb: 2 }}>
        Admin Dashboard
      </Typography>
      <Button variant="contained" color="secondary" onClick={handleLogout} sx={{ mt: 2, mb: 4 }}>
        Logout
      </Button>
      <BookList />
      <MemberList />
    </Container>
  );
};

export default AdminDashboard;
