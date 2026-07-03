const jwt = require("jsonwebtoken")
const User = require("../model/auth")

const userAuth = async (req,res,next) => {
    try{
       const {token} = req.cookies;
       console.log(token)

       if(!token){
     return res.status(401).json({message:"you should be login"});
       }

       const decode = await jwt.verify(token,"demo");
             console.log(decode)
       const {id} = decode;

       const Cuser = await User.findById(id);

       if(!Cuser){
         return res.status(401).json({message:"User not found"});
       }
        
       req.user = Cuser;
       next();
    }catch(err){
      console.log(err)
    }
}


module.exports = userAuth;