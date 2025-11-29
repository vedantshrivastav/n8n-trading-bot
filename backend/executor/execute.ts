import { executeligher } from "./lighter"

export type NodeDocument = {
    id : string,
    type : string,
    credentials : any,
    data:{
        metadata?:any,
        kind : "ACTION" | "TRIGGER" | null | undefined
    }
    nodeId : string
}
export type EdgesDocument = {
    source : string,
    target : string
}
export async function execute(nodes : NodeDocument[],edges : EdgesDocument[]){
    const trigger = nodes.find(x => x.data.kind === 'TRIGGER')
    if(!trigger) return 
    await executeRecursive(trigger?.id,nodes,edges)
}

export async function executeRecursive(sourceId : string,nodes : NodeDocument[],edges:EdgesDocument[]){
    const nodesToExecute = edges.filter(({source,target}) => source === sourceId).map(({target})=> target)
    await Promise.all(nodesToExecute.map(async (nodeClientId) => {
        const node = nodes.find(({id}) => id === nodeClientId)
        if(!node) return
        switch (node.type){
            case "ligher":
                await executeligher(node.data.metadata.asset,node.data.metadata.qty,node.data.metadata.type,node.credentials.API_KEY)
        }
    }))
    await Promise.all(nodesToExecute.map(id => executeRecursive(id,nodes,edges)))
}