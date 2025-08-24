import express from "express";
import routes from "./routes";

const app = express();

app.use(express.json());

// root
app.get("/", (req, res) => {
  res.send("API de Usuários rodando!");
});

app.use("/api", routes);

export default app;
