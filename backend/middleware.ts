import type { Request,Response,NextFunction } from "express";
import type { JwtPayload } from "jsonwebtoken";
import  jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!

export function authMiddleware(req : Request,res:Response,next : NextFunction){
    const header = req.headers["authorization"] as string
    try{
        const response =  jwt.verify(header,JWT_SECRET) as JwtPayload
        req.UserId = response.id
        next()
    }
    catch(e){
        res.status(403).json({message : "You are not logged In"})
    }
}   