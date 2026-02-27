import express from 'express';
import commentRoutes from './route/index.js';
const app = express();
const port = 3001;

app.use(express.json());

app.use('/api/v1/comments', commentRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});