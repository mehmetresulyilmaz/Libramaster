import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button,
  Dialog, DialogContent, DialogTitle, Typography,
} from '@mui/material';
import QRCode from 'qrcode.react';

const MemberList = () => {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [open, setOpen] = useState(false);

  const fetchMembers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/members', {
        headers: { 'x-auth-token': token }
      });
      setMembers(res.data);
    } catch (error) {
      console.error("Error fetching members", error);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleOpen = (member) => {
    setSelectedMember(member);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedMember(null);
  };

  return (
    <>
      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
        Member Management
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {members.map((member) => (
              <TableRow key={member._id}>
                <TableCell>{member.name}</TableCell>
                <TableCell>{member.email}</TableCell>
                <TableCell>
                  <Button onClick={() => handleOpen(member)}>View Card</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {selectedMember && (
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Member Card</DialogTitle>
          <DialogContent style={{ textAlign: 'center' }}>
            <Typography variant="h6">{selectedMember.name}</Typography>
            <Typography variant="body1">{selectedMember.email}</Typography>
            <div style={{ margin: '20px' }}>
              <QRCode value={JSON.stringify({ id: selectedMember._id, name: selectedMember.name })} />
            </div>
            <Button onClick={handleClose}>Close</Button>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default MemberList;
