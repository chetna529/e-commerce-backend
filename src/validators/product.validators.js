const Joi = require('joi');

const createProductSchema = Joi.object({

  name: Joi.string().required(),

  description: Joi.string().required(),

  price: Joi.number().required(),

  stock: Joi.number().required(),

  imageUrl: Joi.string().allow(''),

  categoryId: Joi.number().required()

});

module.exports = {
  createProductSchema
};