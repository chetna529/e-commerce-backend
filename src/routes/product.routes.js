const express = require('express');

const router =
 express.Router();

const authenticate =
 require('../middleware/auth.middleware');

const {

 createProduct,

 getAllProducts,

 getProductById,

 updateProduct,

 deleteProduct

} = require(
 '../controllers/product.controller'
);

router.post(
 '/',
 authenticate,
 createProduct
);

router.get(
 '/',
 getAllProducts
);

router.get(
 '/:id',
 getProductById
);

router.put(
 '/:id',
 authenticate,
 updateProduct
);

router.delete(
 '/:id',
 authenticate,
 deleteProduct
);

module.exports = router;