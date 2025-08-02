const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/;

const emailValidation=async(email)=>{
    if(!emailRegex.test(email)){
        throw new Error('Invalid email address!');
    }
    return true;
}

const registerValidation=async(req,res)=>{
    const { email, password, userName,role,subjects } = req.body;
    if(!email || !password || !userName || !role || !subjects){
        throw new Error('All fields are required!');
    }

   await emailValidation(email);

    if(password.length<8){
        throw new Error('Password must be at least 8 characters long!');
    }

    if(!passwordRegex.test(password)){
        throw new Error('Password is too weak!');
    }

    if(userName.length>=10){
        throw new Error('Username must be less than 10 characters!');
    }

    if(role!=='mentor' && role!=='mentee'){
        throw new Error('Invalid role!');
    }

    if(subjects.length===0){
        throw new Error('At least one subject is required!');
    }

   return true;
}

const loginValidation=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        throw new Error('Email and password are required!');
    }
    await emailValidation(email);
    return true;
}

module.exports={
    registerValidation,
    loginValidation,
    emailValidation
}