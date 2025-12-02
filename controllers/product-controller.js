const Product = require('../models/products');

const getProductStats = async(req,res)=>{
   try{
      
      const result = await Product.aggregate([
         //stage 1: filter products
         {
            $match:{
               inStock: true,
               price: {
                  $gte: 100
               }
            }
         },
         // stage 2: group products
         {
            $group:{
               _id: '$category',
               avgPrice: {
                  $avg: '$price'
               },
               count: {$sum: 1}
            }
         },
         //stage 3:
      ]);
      res.status(200).json({
         success: true,
         data: result
      })
   }catch(e){
      console.log(e);
      res.status(500).json({
         success: false,
         message: 'Something went wrong!'
   })
   }
}
const insertSampleProducts = async(req,res)=>{
   try{

      const sampleProducts = [
         { name: 'Laptop', category: "Electronics", price: 999, inStock: true, tags: ['computer', 'tech'] },
         { name: 'SmartPhone', category: "Electronics", price: 699, inStock: true, tags: ['mobile', 'tech'] },
         { name: 'HeadPhone', category: "Electronics", price: 199, inStock: false, tags: ['audio', 'tech'] },
         { name: 'Running Shoes', category: "Sports", price: 89, inStock: true, tags: ['footware', 'running'] },
         { name: "Novel", category: "Books", price: 15, inStock: true, tags: ['fiction', 'bestseller'] }
      ];

   const result = await Product.insertMany(sampleProducts);
   res.status(201).json({
      success: true,
      message: `Inserted ${result.length} sample products`
   })
   }catch(e){
      console.log(e);
      res.status(500).json({
         success: false,
         message: 'Something went wrong!'
      })
   }
}
const getProductAnalysis = async(req,res)=>{
   try{
      const result = await Product.aggregate([
         //stage 1
         {
            $match: {
               category: "Electronics"
            }
         },
         //stage 2:
         {
            $group:{
               _id: null,
               totalRevenue: {$sum: '$price'},
               avgPrice: {$avg: '$price'},
               maxProductPrice: {$max: '$price'},
               minProductPrice: {$min: '$price'}
            }
         },
         {
            $project: {
               _id: 0,   // we will not get the '_id' property    
               totalRevenue: 1,
               avgPrice:1,
               maxProductPrice: 1,
               minProductPrice: 1,
               priceRange: {
                  $subtract: ["$maxProductPrice", "$minProductPrice"]
               }
            }
         }
      ])
      res.status(200).json({
         success: true,
         data: result
      })
   }catch(e){
      console.log(e);
      res.status(500).json({
         success: false,
         message: 'Something went wrong!'
      })
   }
}




module.exports = { insertSampleProducts, getProductStats, getProductAnalysis }
