import mongoose from "mongoose";



const foodSchema = new mongoose.Schema(

    {
        title : {
        type : String,
        require : true,
        trim: true,
        },

        description : {
            type : String,
            require : true,
        },

        user : {
            type: mongoose.Schema.Types.ObjectId,
            ref : "User",
            required: true
        },

        source : {
            type : String,
            require : true,
        },

    },

    {
        timestamps: true
    }
    
);

const Food = mongoose.model("Food", foodSchema);
export default Food;


