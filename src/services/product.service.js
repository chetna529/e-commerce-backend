const { Product, Category } =
require('../../models');

const getPagination =
require('../utils/pagination');

const createProduct = async (data) => {

  return await Product.create(data);

};

const { Op } = require('sequelize');

const getAllProducts = async (query) => {

  const {
    page,
    limit,
    offset
  } = getPagination(query);

  const search =
    query.search || '';

  const categoryId =
    query.categoryId;

  const sort =
    query.sort || 'createdAt';

  const order =
    query.order || 'DESC';

  const where = {};

  if (search) {

    where.name = {
      [Op.iLike]:
      `%${search}%`
    };

  }

  if (categoryId) {

    where.categoryId =
      categoryId;

  }

  const { count, rows } =
    await Product.findAndCountAll({

      where,

      include:[
        {
          model: Category
        }
      ],

      limit,
      offset,

      order:[
        [sort, order]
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

const getProductById =
async (id) => {

  return await Product.findByPk(
    id,
    {
      include:[
        {
          model: Category
        }
      ]
    }
  );

};

const updateProduct =
async (id,data) => {

  const product =
   await Product.findByPk(id);

  if(!product){

    throw new Error(
      'Product not found'
    );

  }

  await product.update(data);

  return product;

};

const deleteProduct =
async (id) => {

  const product =
   await Product.findByPk(id);

  if(!product){

    throw new Error(
      'Product not found'
    );

  }

  await product.destroy();

  return true;

};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
};