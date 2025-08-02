const { registerValidation,loginValidation } = require("../validators/auth");
const fs=require('fs').promises;
const path = require('path');
const bcrypt = require('bcrypt');
const { generateToken } = require("../util/jwt");

const userPath = path.join(__dirname, '../data/users.json');


const register=async(req,res)=>{
    try{
        await registerValidation(req,res);
        console.log("register::req.body",req.body)
        const { email, password, userName,role,subjects } = req.body;
        const fetchUser=await fs.readFile(userPath,'utf-8');
        const users=JSON.parse(fetchUser);
        const existingUser=users.find(user=>user.email===email);
        if(existingUser){
            return res.status(400).json({success:false,message:'User already exists!'});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        users.push({email,password:hashedPassword,userName,role,subjects});
        await fs.writeFile(userPath,JSON.stringify(users,null,2));
        return res.status(200).json({message:'User Register Successful.'})
    }catch(error){
        res.status(500).json({'message':'User Registration Failed',error:error.message});
    }


}

const login=async(req,res)=>{
    try{
        await loginValidation(req,res);
        const {email,password}=req.body;
        const matchedUser = (await JSON.parse(await fs.readFile(userPath, 'utf-8')))
        .find(user => user.email === email);
        if (!matchedUser) return res.status(404).json({ message: 'User not found!' });
        const isValid = await bcrypt.compare(password, matchedUser.password);
        if (!isValid) return res.status(401).json({ message:'Incorrect password!'});
        const token = generateToken(matchedUser);
        res.status(200).json({ token });
    }catch(error){
        res.status(500).json({'message':'User Login Failed',error:error.message});
    }
}

module.exports={
    register,
    login
}