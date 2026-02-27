import express from 'express';
import snippetRoutes from './routes/snippet.js';

const app = express();
const port = 3000;

app.use(express.json());
app.use('/api/v1/snippets', snippetRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});