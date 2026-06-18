const mongoose = require("mongoose")

const Recipeschema = new mongoose.Schema({

    recipename:{
        type:String,
    },
    ingrident:{
        type:String,
    },
    price:{
        type:String,
    },
    category:{
        type:String,
    },
    rating:{
        type:String,
    },
    healthbenefits:{
        type:String,
    },
    description:{
        type:String,
    },
    image:{
        type:String
    }

    
})

module.exports = mongoose.model("Recipe",Recipeschema)