const orderService = require('../services/order.service');

const checkout = async (req,res)=>{
 try{

  const order =
   await orderService.checkout(

    req.user.id,

    req.body.addressId

   );

  return res.status(201).json({

   success:true,

   data:order

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const getOrders =
async (req,res)=>{

 try{

  const orders =
   await orderService.getOrders(
    req.user.id
   );

  return res.status(200).json({

   success:true,

   data:orders

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const getOrders =
async (req,res)=>{

 try{

  const orders =
   await orderService.getOrders(

    req.user.id,

    req.query

   );

  return res.status(200).json({

   success:true,

   ...orders

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

const cancelOrder =
async (req,res)=>{

 try{

  const order =
   await orderService.cancelOrder(

    req.params.id,

    req.user.id

   );

  return res.status(200).json({

   success:true,

   data:order

  });

 }catch(error){

  return res.status(500).json({

   success:false,

   message:error.message

  });

 }

};

module.exports = {

 checkout,

 getOrders,

 getOrderById,

 cancelOrder

};