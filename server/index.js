import express, {json} from 'express'
import mongoose from 'mongoose';

import user from './router/user.js'
const app = express()
app.use(json())

app.use('/',user)

mongoose.connect("mongodb://localhost:27017/mock").then(()=>{
    console.log("mongodb connected");
    
})
.catch((err)=>{
    console.log('mongoDB not connected',err);
    
})

app.listen(8000,()=>{
    console.log('server started');
    
})
