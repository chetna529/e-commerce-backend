const { Address } = require('../../models');
const createAddress = async (userId, data) => {

  return await Address.create({
    ...data,
    userId
  });

};

const getAllAddresses = async (userId) => {

  return await Address.findAll({
    where: { userId }
  });

};

const getAddressById = async (id, userId) => {

  return await Address.findOne({
    where: {
      id,
      userId
    }
  });

};

const updateAddress = async (id, userId, data) => {

  const address = await Address.findOne({
    where: { id, userId }
  });

  if (!address) {
    throw new Error('Address not found');
  }

  await address.update(data);

  return address;

};

const deleteAddress = async (id, userId) => {

  const address = await Address.findOne({
    where: { id, userId }
  });

  if (!address) {
    throw new Error('Address not found');
  }

  await address.destroy();

  return true;

};