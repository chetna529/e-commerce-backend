const productService =
require('../services/product.service');

const createProduct =
async (req,res)=>{

 try{

  const product =
   await productService
    .createProduct(req.body);

  return res.status(201).json({

   success:true,

   data:product

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const getAllProducts =
async (req,res)=>{

 try{

  const products =
   await productService
    .getAllProducts(
      req.query
    );

  return res.status(200).json({

   success:true,

   ...products

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const getProductById =
async (req,res)=>{

 try{

  const product =
   await productService
    .getProductById(
      req.params.id
    );

  return res.status(200).json({

   success:true,

   data:product

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const updateProduct =
async (req,res)=>{

 try{

  const product =
   await productService
    .updateProduct(
      req.params.id,
      req.body
    );

  return res.status(200).json({

   success:true,

   data:product

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const deleteProduct =
async (req,res)=>{

 try{

  await productService
   .deleteProduct(
     req.params.id
   );

  return res.status(200).json({

   success:true,

   message:
   'Product deleted successfully'

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

module.exports = {
 createProduct,
 getAllProducts,
 getProductById,
 updateProduct,
 deleteProduct
};