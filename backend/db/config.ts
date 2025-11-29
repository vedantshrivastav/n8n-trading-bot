
import mongoose, { mongo, Mongoose } from "mongoose";

const UserSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    }
})

export const UserModel = mongoose.model("Users",UserSchema)



const EdgesSchema = new mongoose.Schema({
    id : {type : String,required: true},
    source : {type : String,required: true},
    target: {type : String,required: true},
},{
    _id : false
})
export const EdgesModel = mongoose.model("Edges",EdgesSchema)

const PositionSchema = new mongoose.Schema({
    x : {type : Number,required : true},
    y : {type : Number,required : true}
},{_id : false})

const NodeDataSchema = new mongoose.Schema({
    kind : {type : String ,enum : ["ACTION","TRIGGER"]},
    metdata : mongoose.Schema.Types.Mixed
},{_id : false})
const WorkflowNodesSchema = new mongoose.Schema({
    id : {type : String,required : true},
    position : PositionSchema,
    credentials : {type : mongoose.Schema.Types.Mixed},
    nodeId : {type : mongoose.Schema.Types.ObjectId, ref : 'Nodes'},
    data : NodeDataSchema
},{_id : false})

const CredentialsTypeSchema = new mongoose.Schema({
    title : {type : String,required : true},
    type :  {type : String,required : true},
    required : {type : Boolean,required : true}
})

const NodeSchema = new mongoose.Schema({
    title : {type : String,required : true},
    description : {type : String},
    type : {type : String,enum : ["ACTION","TRIGGER"],required : true},
    credentialsType : [CredentialsTypeSchema] 
})

export const NodeSchemaModel = mongoose.model("Nodes",NodeSchema)

const WorkflowSchema = new mongoose.Schema({
    userId : {type : mongoose.Schema.Types.ObjectId,required : true,ref : 'User'},
    nodes : [WorkflowNodesSchema],
    edges : [EdgesSchema]
})

export const WorkflowModel = mongoose.model("Workflows",WorkflowSchema)


const ExecutionSchema = new mongoose.Schema({
    workflowId : {type : mongoose.Schema.Types.ObjectId,ref : 'Worflows'},
    status : {type : String,enum : ["PENDING","SUCCESS","FAILURE"]},
    StartTime : {type : Date,default : Date.now(),required : true},
    EndTime : {type : Date}
})
export const ExecutionModel = mongoose.model("Executions",ExecutionSchema)
