const products=require("../modals/productModal")




exports.addProduct=async(req,res)=>{
    try{
        const {name,price,image,category,rating}=req.body
        const newProduct=new products({name,price,image,category,rating})
        await newProduct.save()
        res.status(200).send("product added successfully")

    } catch(err){
        console.log(err);
        res.status(400).send("internal server error")
        
    }
       
}


exports.getProducts=async(req,res)=>{
    try{
           const response=await products.find({})
    res.status(200).send(response)
    }catch(err){

        res.status(400).send("internal server error")
        
    }
 

}
