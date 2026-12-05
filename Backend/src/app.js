import express from "express";
import aiRoutes from "./routes/ai.routes.js";
import errMiddleware from "./middleware/error.middleware.js";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";


const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(helmet())
app.use(express.json({limit:"100kb"}));
app.get('/',(req,res) => {
    res.send("Hello World")
})
app.use("/ai",aiRoutes);
app.use(errMiddleware)
app.use(morgan('dev'))
app.use(cookieParser())

app.use("/api/auth/",authRouter);

export default app;

