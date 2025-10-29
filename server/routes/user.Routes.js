import express from "express";
import * as userController from "../controllers/user.Controller.js"

const router = express.Router()


router.get("/users/",userController.selectUsers)
router.get("/users/:user_id",userController.selectUser)


export default router