import { Router } from "express";
import { Todo } from "../models/Todo.js";
import { parseDueAt } from "../utils/dueAt.js";

const todoRouter = Router();

todoRouter.post("/", async (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (!title) {
    res.status(400).json({ error: "할 일을 입력하세요." });
    return;
  }

  const dueAt = parseDueAt(req.body?.dueAt);
  if (dueAt === undefined) {
    res.status(400).json({ error: "날짜와 시간이 올바르지 않습니다." });
    return;
  }

  const todo = await Todo.create({ title, dueAt });
  res.status(201).json(todo);
});

export default todoRouter;
