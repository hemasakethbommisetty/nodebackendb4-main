const Recipe = require("../models/recipe");
const cloudinary = require("../config/cloudinary");




exports.addrecipe = async (req,res)=>{
try{

  const result = await cloudinary.uploader.upload(
    req.file.path,
    {
        folder: "recipe"
    }
  )

 const recipe = await Recipe.create({
    name:req.body.name,
    price:req.body.price,
    description:req.body.description,
    image:result.secure_url
 });

 res.status(201).json({
    message: "recipes added",
    recipe
 })

}catch(err){
res.status(500).json({
    message: err,
    
 })
}
}
exports.getall = async (req, res) => {
  try {
    const recipe = await Recipe.find();

    res.status(200).json({
      success: true,
      recipe,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getbyid = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    res.status(200).json({
      success: true,
      recipe,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.updaterecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      recipe,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.deleterecipe = async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Recipe deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};