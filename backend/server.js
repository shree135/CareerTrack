import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import routes from "./routes/applicationRoutes.js"
import cors from "cors"

dotenv.config()

const app=express()
const PORT=process.env.PORT

app.use(cors())
app.use(express.json())
app.use("/api/applications",routes)

app.get("/",(req,res)=>{
    res.json({message:"CareerTrack API is running"})
})

await connectDB()

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})