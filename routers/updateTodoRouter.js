import { Router } from "express";
import { Todo } from "../models/Todo.js";

const updateTodoRouter = Router();

updateTodoRouter.put("/:id", async (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (!title) {
    res.status(400).json({ error: "할 일을 입력하세요." });
    return;
  }

  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    { title },
    { new: true, runValidators: true },
  );

  if (!todo) {
    res.status(404).json({ error: "할 일을 찾을 수 없습니다." });
    return;
  }

  res.json(todo);
});

export default updateTodoRouter;
