import {z} from 'zod'

export const SignUpSchema = z.object({
    username : z.string().min(3).max(10),
    password : z.string().min(3).max(10)
})
export const SignInSchema = z.object({
    username : z.string().min(3).max(10),
    password : z.string().min(3).max(10)
})

export const CreateWorkflowSchema = z.object({
    nodes : z.array(z.object({
        type : z.string(),
        data : z.object({
            kind : z.enum(["ACTION","TRIGGER"]),
            metadata : z.any()
        }),
        credentials : z.any(),
        id : z.string(),
        position : z.object({
            x : z.number(),
            y : z.number()
        })
    })),
    edges : z.array(z.object({
        id : z.string(),
        source : z.string(),
        target : z.string()
    }))
})

export const UpdateWorkflowSchema = z.object({
   nodes : z.array(z.object({
        type : z.string(),
        data : z.object({
            kind : z.enum(["ACTION","TRIGGER"]),
            metadata : z.any()
        }),
        credentials : z.any(),
        id : z.string(),
        position : z.object({
            x : z.number(),
            y : z.number()
        })
    })),
    edges : z.array(z.object({
        id : z.string(),
        source : z.string(),
        target : z.string()
    }))
}) 