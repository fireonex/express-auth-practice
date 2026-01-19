import express from 'express';
import mongoose from 'mongoose';

import authRouter from './routes/auth.routes.js';

const PORT = process.env.PORT || 5000;
const DB_URL = process.env.DB_URL

const app = express();

app.use(express.json());
app.use('/auth', authRouter);

async function startApp(){
    try {
        await mongoose.connect(DB_URL)
        app.listen(PORT, () => {
            console.log(`Listening on port ${PORT}`);
        })
    } catch (e) {
        console.log(e)
    }
}

startApp();
