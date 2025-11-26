import { Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: 'grey.800', color: 'white', p: 3, mt: 'auto' }}>
      <Typography align="center">
        © 2025 Автозапчасти. Все права защищены.
      </Typography>
    </Box>
  );
}