const express = require('express');
const router = express.Router();

const authenticate = require('../middleware/auth.middleware');

const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} = require('../controllers/category.controller');

router.post('/', authenticate, createCategory);

router.get('/', getAllCategories);

router.get('/:id', getCategoryById);

router.put('/:id', authenticate, updateCategory);

router.delete('/:id', authenticate, deleteCategory);

module.exports = router;