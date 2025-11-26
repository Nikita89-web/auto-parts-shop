import { useEffect, useState } from 'react';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function CartPage() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart') || '{}'));
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(r => r.json())
      .then(setProducts);
  }, []);

  const updateQuantity = (id, delta) => {
    setCart(prev => {
      const newQty = (prev[id] || 0) + delta;
      if (newQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: newQty };
    });
  };

  const getProduct = (id) => products.find(p => p.id === id);

  const total = Object.keys(cart).reduce((sum, id) => {
    const p = getProduct(Number(id));
    return sum + (p ? p.price * cart[id] : 0);
  }, 0);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <>
  <Header onLogout={handleLogout} />
  <Container sx={{ py: 4 }}>
    <Typography variant="h4" gutterBottom>Корзина</Typography>
    {Object.keys(cart).length === 0 ? (
      <Typography>Корзина пуста</Typography>
    ) : (
      <>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Товар</TableCell>
                <TableCell align="right">Цена</TableCell>
                <TableCell align="center">Количество</TableCell>
                <TableCell align="right">Сумма</TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.keys(cart).map(id => {
                const product = getProduct(Number(id));
                if (!product) return null;
                return (
                  <TableRow key={id}>
                    <TableCell>{product.name}</TableCell>
                    <TableCell align="right">{product.price} ₽</TableCell>
                    <TableCell align="center">
                      <Button onClick={() => updateQuantity(id, -1)}>-</Button>
                      {cart[id]}
                      <Button onClick={() => updateQuantity(id, 1)}>+</Button>
                    </TableCell>
                    <TableCell align="right">{product.price * cart[id]} ₽</TableCell>
                    <TableCell>
                      <IconButton onClick={() => updateQuantity(id, -999)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant="h5" sx={{ mt: 4 }}>
          Итого: {total} ₽
        </Typography>
        <Button variant="contained" size="large" sx={{ mt: 2 }}>
          Оформить заказ
        </Button>
      </>
    )}
  </Container>
  <Footer />
</>
  );
}