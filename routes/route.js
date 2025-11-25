const express = require("express");
const productController=require("../controls/productControls")
const usercontroller=require("../controls/userController")
const jwt=require("../middlewares/JWTmiddleware")
const orderController=require("../controls/orderController")
const CartController=require("../controls/CartController")





const route = express.Router();


route.post("/register",usercontroller.register)
route.post("/login",usercontroller.login)
route.get("/getuser",usercontroller.getUser)


route.post("/addproduct",productController.addProduct)
route.get("/getproducts",productController.getProducts)

route.post("/createorder",jwt,orderController.createOrder)
route.get("/getorders",jwt,orderController.getOrders)
route.get("/getallorders",orderController.getAllOrders) 


route.post("/addtocart", jwt, CartController.addToCart);
route.get("/getcart", jwt, CartController.getCartByUser);
route.post("/reducecart", jwt, CartController.reduceCartItem);
route.delete("/removeitem/:id", jwt, CartController.removeCartItem);









module.exports=route;


