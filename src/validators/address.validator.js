const Joi = require('joi');

const createAddressSchema = Joi.object({

  addressLine1: Joi.string().required(),

  addressLine2: Joi.string().allow(''),

  city: Joi.string().required(),

  state: Joi.string().required(),

  country: Joi.string().required(),

  pincode: Joi.string().required()

});

module.exports = {
  createAddressSchema
};