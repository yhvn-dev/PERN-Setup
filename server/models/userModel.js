import { query } from "../db.js";



export const getUsers = async() =>{
    try{
        const {rows} = await query("SELECT * FROM users")
         return rows
    }catch(err){
        console.error("Error Getting Users",err)
        throw err
    }
  
}


export const getUser = async(user_id) =>{
    try{
        const {rows} = await query("SELECT * FROM users WHERE user_id = $1",[user_id])
         return rows[0]
    }catch(err){
        console.error("Error Getting Users",err)
        throw err
    }
  
}

