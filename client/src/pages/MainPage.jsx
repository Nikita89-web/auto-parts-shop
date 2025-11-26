import { useState, useEffect } from 'react';
import axios from 'axios';
import { Grid, TextField, Card, CardMedia, CardContent, Typography, CardActions, Button, Container } from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function MainPage({ token }) {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart') || '{}'));

  useEffect(() => {
    axios.get('http://localhost:5000/api/products').then(res => {
      setProducts(res.data);
      setFiltered(res.data);
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const lower = search.toLowerCase();
    setFiltered(products.filter(p => p.name.toLowerCase().includes(lower)));
  }, [search, products]);

  const addToCart = (product) => {
    setCart(prev => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <>
      <Header onLogout={handleLogout} />
      <Container sx={{ py: 4 }}>
        <TextField
          fullWidth
          label="Поиск по названию"
          value={search}
          onChange={e => setSearch(e.target.value)}
          sx={{ mb: 4 }}
        />
        <Grid container spacing={4}>
          {filtered.map(product => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card>
                <CardMedia component="img" height="200" image={product.image} alt={product.name} />
                <CardContent>
                  <Typography variant="h6">{product.name}</Typography>
                  <Typography color="text.secondary">{product.description}</Typography>
                  <Typography variant="h5" color="primary" sx={{ mt: 2 }}>
                    {product.price} ₽
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button variant="contained" onClick={() => addToCart(product)}>
                    В корзину
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </>
  );
}