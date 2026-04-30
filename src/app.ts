import express, { Application } from "express";
import cors from "cors";
import { getProduct } from "./modules/product/product.controller";

const app: Application = express();

// middleware
app.use(cors())
app.use(express.json());

// routes
app.get("/products", getProduct);

export default app;