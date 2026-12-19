import express from "express";
import cors from "cors";
import helmet from "helmet";
import { createProductSchema } from "@MR-marketplace/shared";


const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "Marketplace API is running",
  });
});
app.post("/api/test-product", (req, res) => {
  const result = createProductSchema.safeParse(req.body);
 

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid product data",
      errors: result.error.flatten(),
    });
  }
  return res.status(201).json({
    message: "Product data is valid",
    data: result.data,
  });
});

export default app;