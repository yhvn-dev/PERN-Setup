import axios from "axios"

export const fetchUser = async () =>{
    try {
        const users = await axios.get("http://localhost:8080/users")
        console.log("FETCHED USERS",users.data)
        return users.data

    } catch (error) {
        console.error(error,"Error Fetching Users")
        throw error
    }
}

const users = await fetchUser()
console.log(users)