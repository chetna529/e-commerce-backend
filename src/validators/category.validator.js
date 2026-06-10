const Joi = require('joi');

const createCategorySchema = Joi.object({
  name: Joi.string()
    .required(),

  description: Joi.string()
    .allow('')
});

module.exports = {
  createCategorySchema
};