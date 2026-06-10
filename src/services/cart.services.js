const {Cart,CartItem,Product} = require('../../models');

const getOrCreateCart = async (
 userId
) => {

 let cart =
  await Cart.findOne({
   where:{ userId }
  });

 if(!cart){

  cart =
   await Cart.create({
    userId
   });

 }

 return cart;

};

const addToCart = async (userId,productId,quantity) => {

 const cart =
  await getOrCreateCart(
   userId
  );

 const product =
  await Product.findByPk(
   productId
  );

 if(!product){

  throw new Error(
   'Product not found'
  );

 }

 let item =
  await CartItem.findOne({

   where:{
    cartId:cart.id,
    productId
   }

  });

 if(item){

  item.quantity += quantity;

  await item.save();

 }else{

  item =
   await CartItem.create({

    cartId:cart.id,

    productId,

    quantity

   });

 }

 return item;

};

const getCart = async (
 userId
) => {

 const cart =
  await getOrCreateCart(
   userId
  );

 const items =
  await CartItem.findAll({

   where:{
    cartId:cart.id
   },

   include:[
    {
     model:Product
    }
   ]

  });

 return items;

};

const updateCartItem = async (
 itemId,
 quantity
) => {

 const item =
  await CartItem.findByPk(
   itemId
  );

 if(!item){

  throw new Error(
   'Cart item not found'
  );

 }

 item.quantity = quantity;

 await item.save();

 return item;

};

const removeCartItem = async (
 itemId
) => {

 const item =
  await CartItem.findByPk(
   itemId
  );

 if(!item){

  throw new Error(
   'Cart item not found'
  );

 }

 await item.destroy();

 return true;

};

const clearCart = async (
 userId
) => {

 const cart =
  await getOrCreateCart(
   userId
  );

 await CartItem.destroy({

  where:{
   cartId:cart.id
  }

 });

 return true;

};

module.exports = {

 addToCart,

 getCart,

 updateCartItem,

 removeCartItem,

 clearCart

};