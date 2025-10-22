import {Server} from "http";
import {Express} from "express";
import mongoose from "mongoose";
const app = express()

app.get("/",(req: Request,res: Response) => {
    res.status(200).json({
         message:"Welcome to tour management Sysems backend"
    })
})

export default app