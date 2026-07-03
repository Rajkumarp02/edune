const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const authSchema = new mongoose.Schema({
 name:{
    type: String,
    required: true
  },
  email:{
    type: String,
    required: true,
    unique: true
  },
  password:{
    type: String,
    required: true
  },
  mobile:{
    type:Number
  }
 }, { timestamps: true });

 authSchema.methods.getJwtToken = function(){
  return jwt.sign({id:this._id},"demo")
 }


module.exports = mongoose.model('Auth', authSchema);