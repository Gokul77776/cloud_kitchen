import express from "express";
import 'dotenv/config';
import connectDB from "./lib/data_base.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";



const app = express();


app.use(express.json());


connectDB();


app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/food", foodRoutes);




app.get("/", (req, res) => {
    res.send("TaskFlow API is running!");
});




const PORT = 5000;

app.listen(PORT , ()=>{
    console.log(`Server running on port ${PORT}`);
});