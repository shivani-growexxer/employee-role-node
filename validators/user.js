const { emailValidation } = require("./auth");

const imageValidation=async(req,res)=>{
    try{
        console.log("imageValidation::req.files",req.file)
        const image=req.file;
        console.log("imageValidation::image",image)
        if(!image){
            throw new Error('Image is required!');
        }
        if(image.size>10*1024*1024){
            throw new Error('Image size must be less than 10MB!');
        }   
        if(image.mimetype!=='image/jpeg' && image.mimetype!=='image/png'){
            throw new Error('Image must be a JPEG or PNG!');
        }
        return true;
    }catch(error){
        res.status(500).json({message:'Failed to upload image',error:error.message});
    }
}

const updateRoleValidation=async(req,res)=>{
    const {email,role}=req.body;
    if(!email || !role){
        throw new Error('Role and email both are required!');
    }
    await emailValidation(email);
    return true;
}

module.exports={
    imageValidation,
    updateRoleValidation
}