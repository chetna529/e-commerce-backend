const express = require('express');

const router = express.Router();

const authenticate = require('../middleware/auth.middleware');

const { checkout,getOrders,getOrderById,cancelOrder} = require(
 '../controllers/order.controller'
);

router.use(authenticate);

router.post(
 '/checkout',
 checkout
);

router.get(
 '/',
 getOrders
);

router.get(
 '/:id',
 getOrderById
);

router.put(
 '/:id/cancel',
 cancelOrder
);

module.exports = router;