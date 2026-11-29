import  express  from 'express';
import routes from './routes/index.js';
import cors from 'cors';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

const app = express();
const PORT = 3333;

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT,'0.0.0.0', () => {
    console.log(`Servidor executando na porta ${PORT}`);
});