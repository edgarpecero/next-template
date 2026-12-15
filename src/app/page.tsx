import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Placeholder page; the first task of a new project replaces it (step 4 of the how-to).
export default function Home() {
  return (
    <Box
      component='main'
      sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', px: 2 }}
    >
      <Stack
        spacing={1}
        sx={{ maxWidth: 560, textAlign: 'center' }}
      >
        <Typography variant='h4'>Proyecto listo</Typography>
        <Typography color='text.secondary'>
          Creado desde next-template. Cambia esta página en src/app/page.tsx.
        </Typography>
      </Stack>
    </Box>
  );
}
