import { Box, Typography } from '@mui/material';

const About = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4">Sobre</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        Esta é uma página de exemplo para demonstrar as rotas da aplicação.
      </Typography>
    </Box>
  );
};

export default About;