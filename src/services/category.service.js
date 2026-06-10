const { Category } = require('../../models');
const getPagination = require('../utils/pagination');

const createCategory = async (data) => {
  return await Category.create(data);
};

const getAllCategories = async (query) => {

  const { page, limit, offset } =
    getPagination(query);

  const { count, rows } =
    await Category.findAndCountAll({
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

  return {
    totalRecords: count,
    totalPages: Math.ceil(count / limit),
    currentPage: page,
    pageSize: limit,
    data: rows
  };
};

const getCategoryById = async (id) => {
  return await Category.findByPk(id);
};

const updateCategory = async (id, data) => {

  const category =
    await Category.findByPk(id);

  if (!category) {
    throw new Error('Category not found');
  }

  await category.update(data);

  return category;
};

const deleteCategory = async (id) => {

  const category =
    await Category.findByPk(id);

  if (!category) {
    throw new Error('Category not found');
  }

  await category.destroy();

  return true;
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
};