import {Router} from 'express'
import { blog } from '../models/model.js'
const user = Router()

user.get('/api/blog',async(req,res)=>{
    console.log('get blog');
    try {
        
        
        const data  = await blog.find()
        if(data){
            res.status(200).json(data)
        }
        else{
            res.status(404).json({msg:'no blogs'})
        }
    } catch (error) {
        res.status(500).json({msg:'internal server error 123'})
        console.log(error);
        
    }
})

user.post('/api/blogs',async(req,res)=>{
    try {
        console.log("hi");
        
       
        console.log(req.body);
        
        const {title,content,author,category} = req.body
         console.log(title,content,author,category);
        const newData = new blog({
            title:title,
            content:content,
            author:author,
            category:category
        })
        await newData.save() 
        res.status(200).json({msg:' success'})
    } catch (error) {
        res.status(500).json({msg:'internal server error123'})
        console.log(error);
        
    }
})

user.put('/api/blogs/:id',async(req,res)=>{
    try {
        const {title} = req.params
        const {author} = req.body
        console.log(author);
        
        const data  = await blog.findOne({title:title})
        console.log(data);
        
  
        res.status(200).json({msg:'updated'})
    } catch (error) {
        console.log(error);
        
    }
})


export default user