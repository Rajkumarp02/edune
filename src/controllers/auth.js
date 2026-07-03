const User = require('../model/auth.js');
const bcrypt = require('bcrypt');
const sendToken = require('../utils/sendToken');


exports.register = async(req,res) => {
    const {name,email,password,mobile} = req.body; //raja 

    try{
       if(!name || !email || !password ){
        return res.status(400).json({message: "Please fill all the fields"});
       }
       const existingUser = await User.findOne({email:email}); 
       console.log(existingUser)//raja@gmail.com irutha
  
       if(existingUser?.email === email){
        return res.status(400).json({message: "User already exists"}); //error 
       }
       const hPass = await bcrypt.hash(password,10)

      const createUser = new User({ //post method created data new modelname
        name,
        email,
        password: hPass, //$562772ssd
        mobile
      });
      await createUser.save();
      sendToken(createUser,201,res) // frontend res pass 
    }catch(err){
        console.log(err)
        res.status(500).json({message: err.message});
    }
}



exports.login = async(req,res) => {
   try{
        const{email,password} = req.body;

  if(!email || !password){
    return res.status(400).json({message:"All fields requireds"})
  }
   
  const user = await User.findOne({email:email}); //email

  if(!user){
    return res.status(400).json({message:"user not found"})
  }

  const isPWMatch = await bcrypt.compare(password,user.password) 

  if(!isPWMatch){
        return res.status(400).json({message:"PW not found"})
  }

  await sendToken(user,200,res);
   }catch(err){
    console.log(err)
   } 
}


//get profile for you 
exports.me = async (req,res) => {
  try{
 
    const user = req.user;
    if(!user){
      return res.status(400).json({message:"user not found"});
    }
    res.status(200).json({message:"data received",user})
  }catch(err){
   console.log(err)
  }
}