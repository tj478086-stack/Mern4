import express from 'express';
import connectDB from './DATABASE/database.js'; // Adjust the path as necessary
import routing from './routing/routing.js'; // Adjust the path as necessary
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173', // Replace with your Vite frontend URL
  credentials: true,
}));

app.use(express.json());

connectDB();

const port = 3000;

app.use("/api/v1", routing);


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:3000`);
  console.log("Server is running");
});