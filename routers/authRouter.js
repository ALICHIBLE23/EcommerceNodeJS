const express=require('express');
const router=express.Router();
const userController=require("../controllers/userController");

router.post("/auth/signup", authController.signUp);
router.post("/auth/login", authController.login);

module.exports=router;