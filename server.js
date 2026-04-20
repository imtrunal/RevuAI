import 'dotenv/config';
import express from 'express';
import path from 'path';
import { connectDb } from './src/config/db.js';
import { CONFIG } from './src/config/config.js';
import routes from './src/routes/index.js';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = CONFIG.port || 8075;

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), 'public')));
app.set('view engine', 'ejs');
connectDb();

app.use('/', routes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
