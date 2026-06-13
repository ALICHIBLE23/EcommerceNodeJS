const express=require('express');
const router=express.Router();
const userController=require("../controllers/userController");

router.get("/users/:id", userController.getProfile);      
router.put("/users/:id", userController.updateProfile);  
router.delete("/users/:id", userController.deleteProfile);
router.get("/cart", userController.getCart);               
router.post("/cart/items", userController.addItem);        
router.put("/cart/items/:id", userController.updateItem);  
router.delete("/cart/items/:id", userController.removeItem);

module.exports=router;