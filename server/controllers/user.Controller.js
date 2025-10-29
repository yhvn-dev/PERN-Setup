import * as userModel from "../models/userModel.js"


export const selectUser = async (req,res) =>{
    try {
        const {user_id} = req.params;
        const user = await userModel.getUser(user_id)
        res.send(user)
        res.status(200).json({message:"User Selected"})
        console.log("SELECT USER",user)
    } catch (error) {
        console.error("Error Select")
        throw error
    }
}

export const selectUsers = async (req,res) =>{
    try {
 
        const users = await userModel.getUsers()
        
        res.send(users)
        res.status(200).json({message:"Users Ge"})
        console.log("SELECT USER",users)

    } catch (error) {
        console.error("Error Select")
        throw error
    }
}

