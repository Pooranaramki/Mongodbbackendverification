let globalerrors=(err,req,res,next)=>{
      console.error(err.stack)
      res.status(500).send('Something Went worng😆')
      next();
}
module.exports=globalerrors