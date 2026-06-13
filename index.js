const express=require('express');
const app=express();
const db=require('./database').connectDB;
const productRouter= require("../routes/productRouter");
const orderRouter= require("../routes/orderRouter");
const userRouter= require("../routes/userRouter");
app.use(express.json());
app.use('/api',productRouter);
app.use('/api',orderRouter);
app.use('/api',userRouter);
db();
app.listen(3000,()=>{
    console.log('server is running on port 3000');
});
//domain port routerGate Endpoint