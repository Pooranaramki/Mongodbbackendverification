const express = require('express');
const morgan = require('morgan')
let cors = require('cors')
// const bcrypt=require('bcrypt')
// const jwt=require('jsonwebtoken')
require('dotenv').config()
const helmet=require('helmet')
const connection = require('./config/db')
// const product = require('./models/productmodel')
const limiter=require('./middlewares/ratelimit.js')
let globalerrors=require('./middlewares/globalcatches.js')
// const Users=require('./models/usermodel.js')
// const sendemail=require('./utils/gmail')
const app = express();
const port = process.env.PORT || 3000

//routes
let productroutes=require('./routes/productroutes.js')
let userroutes=require('./routes/userroutes.js')


//To register a MIDDLEWARE
app.use(express.json())
app.use(morgan('combined'))

app.use(cors({
    origin:'http://localhost:5173'
}))

app.use(limiter)
app.use(helmet())
app.use('/',productroutes)
app.use('/api',userroutes)
app.use(globalerrors)

app.get('/health',(req,res)=>{
    res.json({msg:"server is active "})
})

// app.post('/products',async(req,res)=>{
//     try{
//         await product.create(req.body)
//         res.status(200).json({msg:"products saved"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.post('/bulkproducts',async(req,res)=>{
//     try{
//         await product.insesrtMany(req.body)
//         res.status(201).json({msg:"products saved"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })


// app.get('/products',async(req,res)=>{
//     try{
//         let productslimit=req.query.maxlimit
//         let fetchedproducts=await product.find().limit(productslimit);
        
//         res.status(200).json(fetchedproducts) 
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.get('/product',async(req,res)=>{
//     try{
//         let productid=req.query.pid
//         let fetchedproduct=await product.findById(productid)
//          res.status(200).json(fetchedproduct) 
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })


// app.delete('/product/:id',async(req,res)=>{
//     try{
//         let proid=req.params.id
//         await product.findByIdAndDelete(proid)
//         res.json({msg:"product deleted"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.patch('/product/:id',async(req,res)=>{
//     try{
//        let proid=req.params.id
//        await product.findByIdAndUpdate(proid,req.body)
//        res.json({msg:"product is updated"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

//================user routs===========//
// app.post('/register',async (req,res)=>{
//     const{username,password,email,role}=req.body
//     //cl-verify whether the user is providing all the details or not?
//     if(!username || !password || !email || !role){
//         return res.json({msg:"missing fields"})
//     }

//     //c2-check whether the user already exist or not 
//     let userfound = await Users.findOne({username})
//     if (userfound){
//         return res.json({msg:"user already exist"})
//     }

//     //T-hash the passwords before storing them in db
//     let hashedpassword=await bcrypt.hash(password,10)

// await Users.create({username,password:hashedpassword,email,role})
// res.json({msg:"Registration successfull"})
// await sendemail(email,username);

// })

// app.post('/login', async (req,res)=>{
//     const {email,password}=req.body
//     //c1
//     if(!email || !password){
//         return res.json(({msg:"missing fields"}))
//     }
//     //c2-check the email is right or wrong
//     let userfound= await Users.findOne({email})
//     if(!userfound){
//         return res.json(({msg:"Invalid email or password"}))
//     }
//     //c3-check the password is correct or not 
//    let ispassword= await bcrypt.compare(password,userfound.password)
//    if(!ispassword){
//     return res.json(({msg:"Invalid password"}))
//    }
//    //to generate the token the jwt provides a function called sign()
//    let token=await jwt.sign({useremail:email,aud:'sece backend'},
//     process.env.JWTSECRET,
//     {expiresIn:'10d'})
//    return res.json(({msg:"Login successfull",token}))

// })


app.listen(port,()=> {
    console.log(`server is running on ${port}`)
connection();
})