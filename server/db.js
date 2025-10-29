import pg from "pg"
import dotenv from "dotenv"
dotenv.config()

const db = new pg.Client({
    host:process.env.PG_HOST,
    user:process.env.PG_USER,
    database:process.env.PG_DB,
    password:process.env.PG_PASS,
    port:process.env.PG_PORT
})
console.log(db.host,db.user,db.database,db.password,db.port)

const connect = async () =>{
     try {
        await db.connect()
        console.log("Sucessfully Connected to PostgreSQL")
    } catch (error) {
        console.error(error,"Connection Error")
        process.exit(-1);
    }
}
connect()

db.on("error", (err) => {
    console.error("Connection Error", err)
    process.exit(-1)
})

export const query = async (text,params) =>{
    return db.query(text,params)
}

