import express from 'express';
import cors from 'cors';
import urlRoutes from './routes/urlRoutes';
import { errorHandler } from './middlewares/errorHandler';



const app = express();
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
	const start = process.hrtime();
	res.on('finish', () => {
		const diff = process.hrtime(start);
		const timeMs = (diff[0] * 1e3 + diff[1] / 1e6).toFixed(2);
		console.log(
			`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${timeMs}ms`
		);
	});
	next();
});


app.use('/api', urlRoutes);


app.get('/', (req, res) => res.send('URL Shortener API'));


app.use(errorHandler);


export default app;