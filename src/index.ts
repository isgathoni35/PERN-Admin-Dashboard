import express, {Request, Response} from 'express';

const app = express();

const PORT = 8000;

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({ message: 'Hello, World!' });
});

app.get('*', (req: Request, res: Response) => {
    res.status(404).json({ message: 'Route not found' });
});

// TODO: Build our first route right here!

app.listen(PORT, () => {
  console.log(`🚀 Production server running on http://localhost:${PORT}`);
});