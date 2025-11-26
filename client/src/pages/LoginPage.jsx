import { useState } from 'react';
import { TextField, Button, Container, Typography, Box, Tab, Tabs } from '@mui/material';
import axios from 'axios';

export default function LoginPage({ setToken }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
    const url = isRegister ? '/api/register' : '/api/login';
    try {
      const res = await axios.post(`http://localhost:5000${url}`, { email, password });
      if (!isRegister) {
        setToken(res.data.token);
      } else {
        alert('Регистрация успешна! Теперь войдите');
        setIsRegister(false);
      }
    } catch (e) {
      alert(e.response?.data?.error || 'Ошибка');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h4" gutterBottom>
          {isRegister ? 'Регистрация' : 'Вход'}
        </Typography>
        <Tabs value={isRegister ? 1 : 0} onChange={(_, v) => setIsRegister(v === 1)}>
          <Tab label="Вход" />
          <Tab label="Регистрация" />
        </Tabs>
        <Box component="form" sx={{ mt: 2, width: '100%' }}>
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            label="Пароль"
            type="password"
            margin="normal"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleSubmit}>
            {isRegister ? 'Зарегистрироваться' : 'Войти'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
}