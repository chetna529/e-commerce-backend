const addressService =
require('../services/address.service');

const createAddress = async (req, res) => {

  try {

    const address =
      await addressService.createAddress(
        req.user.id,
        req.body
      );

    return res.status(201).json({
      success: true,
      data: address
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const getAllAddresses = async (req, res) => {

  try {

    const addresses =
      await addressService.getAllAddresses(
        req.user.id
      );

    return res.status(200).json({
      success: true,
      data: addresses
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const getAddressById = async (req, res) => {

  try {

    const address =
      await addressService.getAddressById(
        req.params.id,
        req.user.id
      );

    return res.status(200).json({
      success: true,
      data: address
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const updateAddress = async (req, res) => {

  try {

    const address =
      await addressService.updateAddress(
        req.params.id,
        req.user.id,
        req.body
      );

    return res.status(200).json({
      success: true,
      data: address
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const deleteAddress = async (req, res) => {

  try {

    await addressService.deleteAddress(
      req.params.id,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: 'Address deleted'
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

