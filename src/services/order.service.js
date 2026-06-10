const { Order,OrderItem,Cart,CartItem,Product,Address,sequelize } = require('../../models');

const checkout = async (
 userId,
 addressId
) => {

 const transaction =
  await sequelize.transaction();

 try {

  const cart =
   await Cart.findOne({
    where:{ userId }
   });

  if(!cart){
   throw new Error(
    'Cart not found'
   );
  }

  const cartItems =
   await CartItem.findAll({

    where:{
     cartId:cart.id
    },

    include:[Product]

   });

  if(cartItems.length===0){
   throw new Error(
    'Cart is empty'
   );
  }

  let totalAmount = 0;

  cartItems.forEach(item=>{

   totalAmount +=
    Number(item.Product.price)
    *
    item.quantity;

  });

  const order =
   await Order.create({

    userId,

    addressId,

    totalAmount,

    status:'PLACED'

   },{
    transaction
   });

  for(const item of cartItems){

   if(
    item.Product.stock <
    item.quantity
   ){

    throw new Error(
     `${item.Product.name} out of stock`
    );

   }

   await OrderItem.create({

    orderId:order.id,

    productId:item.productId,

    price:item.Product.price,

    quantity:item.quantity

   },{
    transaction
   });

   await item.Product.update({

    stock:
     item.Product.stock -
     item.quantity

   },{
    transaction
   });

  }

  await CartItem.destroy({

   where:{
    cartId:cart.id
   },

   transaction

  });

  await transaction.commit();

  return order;

 } catch(error){

  await transaction.rollback();

  throw error;

 }

};

const getOrders = async (
 userId
) => {

 return await Order.findAll({

  where:{ userId },

  include:[
   {
    model:OrderItem
   }
  ],

  order:[
   ['createdAt','DESC']
  ]

 });

};

const getPagination =
 require('../utils/pagination');

const getOrders = async (
 userId,
 query
) => {

 const {
  page,
  limit,
  offset
 } = getPagination(query);

 const { count, rows } =
  await Order.findAndCountAll({

   where:{
    userId
   },

   include:[
    {
     model:OrderItem
    }
   ],

   limit,
   offset,

   order:[
    ['createdAt','DESC']
   ]

  });

 return {

  totalRecords: count,

  totalPages:
   Math.ceil(count / limit),

  currentPage: page,

  pageSize: limit,

  data: rows

 };

};

const cancelOrder = async (id,userId)=>{

 const order = await Order.findOne({
   where:{
    id,
    userId
   }

  });

 if(!order){

  throw new Error(
   'Order not found'
  );

 }

 order.status =
  'CANCELLED';

 await order.save();

 return order;

};

module.exports = {

 checkout,

 getOrders,

 getOrderById,

 cancelOrder

};