import express from "express";
import { connectMongo } from "./db/mongoose.js";
import todoRouter from "./routers/todoRouter.js";
import getTodoRouter from "./routers/getTodoRouter.js";
import updateTodoRouter from "./routers/updateTodoRouter.js";
import deleteTodoRouter from "./routers/deleteTodoRouter.js";

const app = express();
const port = Number(process.env.PORT) || 5100;

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  next();
});
app.use("/todos", todoRouter);
app.use("/todos", getTodoRouter);
app.use("/todos", updateTodoRouter);
app.use("/todos", deleteTodoRouter);

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

async function start() {
  await connectMongo();

  const server = app.listen({ port, host: "127.0.0.1" });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`포트 ${port}번이 이미 사용 중입니다.`);
    } else {
      console.error(err);
    }
    process.exit(1);
  });

  server.on("listening", () => {
    console.log(`todo-backend listening on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error("MongoDB 연결 실패", err);
  process.exit(1);
});
