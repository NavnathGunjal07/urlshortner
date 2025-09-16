import express from 'express';
import cors from 'cors';
import urlRoutes from './routes/urlRoutes';
import { errorHandler } from './middlewares/errorHandler';


const app = express();
app.use(cors());
app.use(express.json());


app.use('/api', urlRoutes);


app.get('/', (req, res) => res.send('URL Shortener API'));


app.use(errorHandler);


export default app;