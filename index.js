import express from 'express'



const app=express()



app.get('/',(req,res)=>{
    let a;
    let l = Number(req.query.l);
    let b = Number(req.query.b);
    a = (l*b)/2;

    res.send(a)

})

console.log("hello")


app.listen(3000,()=>{
    console.log("server is lisening")
})