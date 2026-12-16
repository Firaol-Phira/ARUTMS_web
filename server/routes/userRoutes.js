const express = require("express")
const router=express.Router()
const authMiddleware = require("../middleware/authMiddleware");

const {create,login,me,getUsers,resetPassword}=require("../controllers/userController")

router.post("/create", create);

router.post("/login",login)

router.get("/me",authMiddleware,me)
router.get("/get",authMiddleware,getUsers)
router.post("/:userid/resetPassword",authMiddleware,resetPassword)


module.exports=router;

