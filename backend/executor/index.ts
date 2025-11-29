import { ExecutionModel, WorkflowModel } from "../db/config"
import { execute } from "./execute"
import mongoose from "mongoose"
async function main(){
    await mongoose.connect(process.env.MONGO_URL!)
    while(1){
       const workflows = await WorkflowModel.find({})
       workflows.map(workflow => {
        const trigger = workflow.nodes.find(x => x.data?.kind === 'TRIGGER')
        if(!trigger) return
          switch (trigger?.type){ // Maybe because the schema is changed fix that
             case "timer":
                const timeInSec = trigger.data?.metdata.time
                const execution = await ExecutionModel.findOne({
                    workflowId : workflow.id
                }).sort({
                    startTime : "desc"
                })
                if(!execution || new Date(execution.StartTime).getTime() < Date.now() - (timeInSec*1000)){
                    const execution =  await ExecutionModel.create({
                        workflowId : workflow.id,
                        status : "PENDING",
                        StartTime : new Date()
                    })
                    await execute(workflow.nodes,workflow.edges)
                    execution.EndTime = new Date()
                    execution.save()
                }
          }
       })
       await new Promise(x => setTimeout(x,2000))
    }
}