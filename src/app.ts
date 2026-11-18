import express, {Request, Response } from "express";
import {authRoutes} from "./routes/Auth.routes";

const app = express();
app.use(express.json());

app.get("/task", (request: Request, response: Response) => {
    return response.status(200).json({
        tasks:[{ id: 1, name: "Fazer trabalho", done: false}]
    });
});

app.use(authRoutes);

export default app;

