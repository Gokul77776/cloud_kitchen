import express from "express";
import { createTask, getTasks } from "../controllers/taskController.js";
import protect from "../middleware/authMiddleware.js";


const taskRoutes = express.Router();


taskRoutes.post("/create", protect ,createTask);
taskRoutes.get("/getTasks" , protect, getTasks);

export default taskRoutes; 

