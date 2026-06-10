const cartService = require('../services/cart.service');

const addToCart =async (req,res)=>{
   try{

  const item =
   await cartService.addToCart(

    req.user.id,

    req.body.productId,

    req.body.quantity

   );

  return res.status(201).json({

   success:true,

   data:item

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const getCart =async (req,res)=>{

 try{

  const items =
   await cartService.getCart(
    req.user.id
   );

  return res.status(200).json({

   success:true,

   data:items

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const updateCartItem =async (req,res)=>{

 try{

  const item =
   await cartService.updateCartItem(

    req.params.id,

    req.body.quantity

   );

  return res.status(200).json({

   success:true,

   data:item

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const removeCartItem =async (req,res)=>{

 try{

  await cartService.removeCartItem(
   req.params.id
  );

  return res.status(200).json({

   success:true,

   message:'Item removed'

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const clearCart =async (req,res)=>{

 try{

  await cartService.clearCart(
   req.user.id
  );

  return res.status(200).json({

   success:true,

   message:'Cart cleared'

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

module.exports = {

 addToCart,

 getCart,

 updateCartItem,

 removeCartItem,

 clearCart

};