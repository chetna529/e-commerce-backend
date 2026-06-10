const express = require('express');

const router = express.Router();

const authenticate =
require('../middleware/auth.middleware');

const {

 createAddress,
 getAllAddresses,
 getAddressById,
 updateAddress,
 deleteAddress

} = require('../controllers/address.controller');

router.use(authenticate);

router.post('/', createAddress);

router.get('/', getAllAddresses);

router.get('/:id', getAddressById);

router.put('/:id', updateAddress);

router.delete('/:id', deleteAddress);

module.exports = router;