import uploadToCloudinary from "../lib/uploadToCloudinary.js";
import Food from "../models/Food.js";

 

export const createFood = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image or video"
            });
        }

        const result = await uploadToCloudinary(
            req.file.buffer,
            "auto"
        );

        const food = await Food.create({
            title,
            description,
            source: result.secure_url,
            user: req.user
        });

        res.status(201).json({
            message: "Food created successfully",
            food
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


export const getFoods = async( req , res) => {

    try {

        const foods = await Food.find({ user : req.user }).sort({ createdAt : -1 });
        res.status(200).json({ message : "Foods fetched successfully" , count : foods.length , foods });


    } catch (error) {

        res.status(500).json({ message : error.message });
        
    }
}

export const getFoodById = async (req , res) => {
    try {
        
        const food = await Food.findOne({  _id: req.params.id , user: req.user });

        res.status(200).json({ message : "Food fetched successfully" , food });


    } catch (error) {
        
        res.status(500).json({ message : error.message });

    }
}

export const deleteFood = async (req , res)=>{
    try {
        
        const food = await Food.deleteOne({ _id : req.params.id , user : req.user });

        res.status(200).json({ message : "Deleted successfully" , food });



    } catch (error) {

        res.status(500).json({ message : error.message });
        
    }
}

