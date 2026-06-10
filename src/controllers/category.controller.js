const categoryService =
require('../services/category.service');

const createCategory =
async (req, res) => {

 try {
console.log("BODY:", req.body);
  const category =
   await categoryService
    .createCategory(req.body);

  return res.status(201).json({
   success:true,
   data:category
  });

 } catch(error){

  return res.status(500).json({
   message:error.message
  });

 }

};

const getAllCategories = async (req, res) => {
  try {

    const categories =
      await categoryService
        .getAllCategories(req.query);

    return res.status(200).json({
      success: true,
      ...categories
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};
const getCategoryById = async (req, res) => {
  try {

    const category =
      await categoryService.getCategoryById(
        req.params.id
      );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: category
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const updateCategory = async (req, res) => {
  try {

    const category =
      await categoryService.updateCategory(
        req.params.id,
        req.body
      );

    return res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: category
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const deleteCategory = async (req, res) => {
  try {

    await categoryService.deleteCategory(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
 createCategory,
 getAllCategories,
 getCategoryById,
 updateCategory,
 deleteCategory
};