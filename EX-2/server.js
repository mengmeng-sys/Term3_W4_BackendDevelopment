import express from 'express';
import { articles } from './models/data.js';
import router from './Routes/routes.js';
import logger from './middleware/logger.js';

const app = express();

const PORT = 3001;

// app.get('/', (req, res) => {
//     res.json(articles)
// });
app.use(logger);
app.use(express.json());
app.use('/api', router);    

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}/api`);
});