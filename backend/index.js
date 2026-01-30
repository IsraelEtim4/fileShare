import express from 'express';
import connectDB from './database/db.js';
import router from './routes/api.js';

const app = express();
const port = 5000;

app.use(cors());
app.use('/', router);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

connectDB();