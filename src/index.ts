import express from 'express';
import router from './routes/api'

const app = express();

// Middleware
app.use('/api', router)

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})