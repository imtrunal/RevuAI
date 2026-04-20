import User from '../models/User.js';

const addUser = async (data) => {
  try {
    const user = await User.create(data);
    return user;
  } catch (error) {
    throw new Error(error.message || 'Failed to add new user.');
  }
};

const findUserByCompanyId = async (companyId) => {
  try {
    return await User.findOne({ companyId }).populate('planId');
  } catch (error) {
    throw new Error(error.message || 'Failed to find user by CompanyId.');
  }
};

const findUserId = async (id) => {
  try {
    return await User.findById(id).populate('planId');
  } catch (error) {
    throw new Error(error.message || 'Failed to find user by id.');
  }
};

const updateUser = async (id, newData) => {
  try {
    return await User.findByIdAndUpdate(id, newData, {
      returnDocument: 'after',
    });
  } catch (error) {
    throw new Error(error.message || 'Failed to update user.');
  }
};

const updateUserStatus = async (id, status) => {
  try {
    return await User.findByIdAndUpdate(
      id,
      { isActive: status },
      { returnDocument: 'after' },
    );
  } catch (error) {
    throw new Error(error.message || 'Failed to update user.');
  }
};

const listAllUser = async () => {
  try {
    return await User.find().populate('planId').sort({ createdAt: -1 });
  } catch (error) {
    throw new Error(error.message || 'Failed to list user.');
  }
};

const deleteUser = async (id) => {
  try {
    return await User.findByIdAndDelete(id);
  } catch (error) {
    throw new Error(error.message || 'Failed to delete users.');
  }
};

export default {
  addUser,
  findUserByCompanyId,
  findUserId,
  updateUser,
  updateUserStatus,
  deleteUser,
  listAllUser,
};
