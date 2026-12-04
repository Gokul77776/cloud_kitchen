import express from "express";
import { createFood, deleteFood, getFoodById, getFoods } from "../controllers/foodController.js";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const foodRoutes = express.Router();


foodRoutes.post("/add" , protect, upload.single("source"), createFood );
foodRoutes.get("/getFoods" , protect , getFoods );
foodRoutes.get("/getFood/:id" , protect , getFoodById );
foodRoutes.delete("/deleteFood/:id" , protect, deleteFood );


export default foodRoutes;
