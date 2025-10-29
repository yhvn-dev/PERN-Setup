import userRoutes from "./routes/user.Routes.js"
import express from "express"
import cors from "cors"
import dotenv from "dotenv"


const app = express()
app.use(express.json())
app.use(cors())

app.use("",userRoutes)


app.get("/hello",(req,res) =>{
    res.json({message:"Hello"})
})

app.get("/",(req,res) =>{
    res.json({message:"Server is Running"})
})

const PORT = 8080
app.listen(PORT,()=>{
    console.log(`Listening to Port, http://localhost:${PORT}`)
})

