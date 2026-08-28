import { Router } from "express";
import { Todo } from "../models/Todo.js";

const getTodoRouter = Router();

getTodoRouter.get("/", async (_req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});

export default getTodoRouter;
