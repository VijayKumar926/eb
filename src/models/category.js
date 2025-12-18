import mongoose from "mongoose";

const categorySchema=new mongoose.Schema({
    name:{
        tyye:String,
        require:true,
        unique:true
    },

    image:{
        tyye:String,
    default:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa9qaHFAorcbU9b48fXOkpoZEsxMM10L1j3w&s"
    },

},{timestamps:true
})

const Category=mongoose.model("Category",categorySchema);
export default Category;
