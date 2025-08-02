const jwt = require('jsonwebtoken');
const SECRET_KEY = "DemoApp@123";

function generateToken(user){
    return jwt.sign({user},SECRET_KEY,{expiresIn:'1h'});
}

function verifyToken(token){
    return jwt.verify(token,SECRET_KEY);
}

module.exports={
    generateToken,
    verifyToken
}