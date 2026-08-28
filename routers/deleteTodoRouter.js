import { Router } from "express";
import { Todo } from "../models/Todo.js";

const deleteTodoRouter = Router();

deleteTodoRouter.delete("/:id", async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);

  if (!todo) {
    res.status(404).json({ error: "할 일을 찾을 수 없습니다." });
    return;
  }

  res.json(todo);
});

export default deleteTodoRouter;
