let Users=require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const sendemail=require('../utils/gmail')
let signup=async (req,res)=>{
    const{username,password,email,role}=req.body
    //cl-verify whether the user is providing all the details or not?
    if(!username || !password || !email || !role){
        return res.json({msg:"missing fields"})
    }

    //c2-check whether the user already exist or not 
    let userfound = await Users.findOne({username})
    if (userfound){
        return res.json({msg:"user already exist"})
    }

    //T-hash the passwords before storing them in db
    let hashedpassword=await bcrypt.hash(password,10)

await Users.create({username,password:hashedpassword,email,role})
res.json({msg:"Registration successfull"})
await sendemail(email,username);

}

 let signin=async (req,res)=>{
    const {email,password}=req.body
    //c1
    if(!email || !password){
        return res.json(({msg:"missing fields"}))
    }
    //c2-check the email is right or wrong
    let userfound= await Users.findOne({email})
    if(!userfound){
        return res.json(({msg:"Invalid email or password"}))
    }
    //c3-check the password is correct or not 
   let ispassword= await bcrypt.compare(password,userfound.password)
   if(!ispassword){
    return res.json(({msg:"Invalid password"}))
   }
   //to generate the token the jwt provides a function called sign()
   let token=await jwt.sign({useremail:email,role:userfound.role,aud:'sece backend'},
    process.env.JWTSECRET,
    {expiresIn:'10d'})
   return res.json(({msg:"Login successfull",token}))

}

module.exports={signup,signin}