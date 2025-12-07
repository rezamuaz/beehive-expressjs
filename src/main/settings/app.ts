import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRouter from '../routes/auth-route';
import userRouter from '../routes/user-route';
import postRouter from '../routes/post-route';
import categoryRouter from '../routes/category-route';
import projectRouter from '../routes/project-route';
import { Logger } from '@/middlewares/logger';




const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(Logger); 
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => res.send("Hello World"));        
app.use("/api/auth", authRouter);
app.use('/api/users', userRouter);
app.use('/api/posts', postRouter);
app.use('/api/categories', categoryRouter);
app.use('/api/projects', projectRouter);
export { app };
