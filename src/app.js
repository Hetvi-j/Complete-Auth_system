import express from "express";
import cors from 'cors';
import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import blogRoutes from "./routes/blog.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import adminRoutes from "./routes/admin.routes.js"; 


const app = express();

app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text({ type: "text/*" }));
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/v1/blog", blogRoutes);
app.use("/api/v1/category", categoryRoutes);
app.use("/api/v1/admin", adminRoutes);

export default app;