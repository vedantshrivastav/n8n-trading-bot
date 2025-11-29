import express from 'express'
import mongoose from 'mongoose'
import { CreateWorkflowSchema, SignInSchema, SignUpSchema } from './types'
import { NodeSchemaModel, UserModel, WorkflowModel } from './db/config'
import jwt from 'jsonwebtoken'
import { authMiddleware } from './middleware'
const app = express()
const PORT = 3000

const JWT_SECRET = process.env.JWT_SECRET!

await mongoose.connect(process.env.MONGO_URL!)
app.use(express.json())
app.post('/signup',async (req,res) => {
    const {success,data} = SignUpSchema.safeParse(req.body)
    if(!success){
        res.status(403).json({message : 'Incorrect request'})
        return
    }
    try{
        const user = await UserModel.create({
        username : data.username,
        password : data.password
    })
     res.status(200).json({id : user._id})
    }
    catch(e){
        res.status(411).json("Username already exists")
        console.error('some error occured',e)
    }
})

app.post('/signin',async(req,res) => {
    const {success,data} = SignInSchema.safeParse(req.body)
    if(!success){
        res.status(403).json({
            message : "Incorrect Inputs"
        })
    }
    try{
        const user = await UserModel.findOne({
            username : data?.username,
            password : data?.password
        })
        if(user){
            const token = jwt.sign({
        id : user._id
     },JWT_SECRET)
       res.status(200).json({id : user._id,token})
        }
        else{
            res.status(403).json({
                message : "Incorrect Credentials"
            })
        }
    }
    catch(e){
        res.status(411).json({message : "Username already exists"})
    }
})

app.post('/workflow',authMiddleware,async (req,res)=> {
   const UserId = req.UserId
   const {success,data} = CreateWorkflowSchema.safeParse(req.body)
   if(!success){
        res.status(403).json({
           message :  "Incorrect inputs"
        })
        return
   }
   try{
        const workflow = await WorkflowModel.create({
            userId : UserId,
            nodes : data.nodes,
            edges : data.edges
        })
        res.json({
            id : workflow._id
        })
   }
   catch(e){
    res.status(411).json({
        message : "Failed to create workflow"
    })
   }
})

app.get('/workflow/:workflowId',authMiddleware,async(req,res) => {
    const workflow = await WorkflowModel.findById(req.params.workflowId)
    if(!workflow){
        res.status(404).json({
            message : "Workflow not found"
        })
        return
    }
    res.status(200).json(workflow)
})

app.get('/workflows',authMiddleware,async(req,res) => {
    const workflows = await WorkflowModel.find({userId : req.UserId})
    res.json(workflows)
})

app.get('/nodes',async (req,res) => {
    const nodes = await NodeSchemaModel.find()
    res.json(nodes)
})
app.listen(PORT,()=> {
    console.log(`Server running on ${PORT}`)
})