import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Header({ onLogout }) {
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Автозапчасти Оптом
        </Typography>
        
        <Button color="inherit" onClick={() => navigate('/')}>
          Каталог
        </Button>
        <Button color="inherit" onClick={() => navigate('/cart')}>
          Корзина
        </Button>
        <Button color="inherit" onClick={onLogout}>
          Выйти
        </Button>
      </Toolbar>
    </AppBar>
  );
}