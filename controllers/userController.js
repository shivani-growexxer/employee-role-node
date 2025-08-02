
const fs=require('fs').promises;
const path = require('path');
const { imageValidation,updateRoleValidation } = require('../validators/user');
const userPath = path.join(__dirname, '../data/users.json');

const getUsers=async(req,res)=>{
    try{
        const users=await fs.readFile(userPath,'utf-8');
        if(!users){
            return res.status(404).json({message:'No users found!'});
        }
        const parsedUsers=JSON.parse(users);
        res.status(200).json(parsedUsers);
    }catch(error){
        res.status(500).json({message:'Failed to fetch users',error:error.message});
    }
}

const uploadImage=async(req,res)=>{
    try{
        await imageValidation(req,res);
        const image=req.file;
        const imageBuffer=image.buffer;
        const imagePath=path.join(__dirname,'../data/images',`${Date.now()}.jpg`);
        await fs.writeFile(imagePath,imageBuffer);
        res.status(200).json({message:'Image uploaded successfully!'});
    }catch(error){
        res.status(500).json({message:'Failed to upload image',error:error.message});
    }
}

const updateRole=async(req,res)=>{
    try{
        await updateRoleValidation(req,res);
        const {email,role}=req.body;    
        const users=await fs.readFile(userPath,'utf-8');
        const parsedUsers=JSON.parse(users);
        const userIndex = parsedUsers.findIndex(user => user.email === email);
        if (userIndex === -1) {
            return res.status(404).json({ message: 'User not found with the provided email!' });
        }
        parsedUsers[userIndex].role = role;
        await fs.writeFile(userPath, JSON.stringify(parsedUsers, null, 2));
        res.status(200).json({ 
            message: 'Role updated successfully!'
        });
    }catch(error){
        res.status(500).json({message:'Failed to update role',error:error.message});
    }
}

module.exports={
    getUsers,
    uploadImage,
    updateRole
}