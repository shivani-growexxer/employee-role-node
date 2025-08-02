const jwt = require('jsonwebtoken');
const SECRET_KEY = "DemoApp@123";
const fs=require('fs').promises;
const path = require('path');
const userPath = path.join(__dirname, '../data/users.json');

const verifyToken = (req,res,next)=>{
    const token = req.headers.authorization;
    if(!token){
        return res.status(401).json({message:'Unauthorized!'});
    }
    jwt.verify(token,SECRET_KEY,(err,decoded)=>{    
        if(err){
            return res.status(401).json({message:'Unauthorized!'});
        }
        req.user=decoded;
        next();
    })
}

const mentorMiddleware=async(req,res,next)=>{ 
    try {
        const token = req.headers.authorization;
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized! Token required.' });
        }

        jwt.verify(token, SECRET_KEY, async (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: 'Unauthorized! Invalid token.' });
            }
            try {
                const users = await fs.readFile(userPath, 'utf-8');
                const parsedUsers = JSON.parse(users);
                console.log("mentorMiddleware::parsedUsers",parsedUsers,"decoded",decoded.user.email)
                const user = parsedUsers.find(user => user.email === decoded.user.email);
                console.log("mentorMiddleware::user",user)
                if (!user) {
                    return res.status(404).json({ message: 'User not found!' });
                }

                if (user.role !== 'mentor') {
                    return res.status(403).json({ message: 'Access denied! Only mentors can update roles.' });
                }

                req.user = decoded;
                req.currentUser = user;
                next();
            } catch (fileError) {
                return res.status(500).json({ message: 'Failed to verify mentor status', error: fileError.message });
            }
        });
    } catch (error) {
        return res.status(500).json({ message: 'Authorization failed', error: error.message });
    }

}

module.exports={verifyToken,mentorMiddleware};