import Admin from '../models/Admin.js';
import User from './../models/User.js';

const findByMobile = async (mobile) => {
  try {
    return await Admin.findOne({ mobile });
  } catch (error) {
    throw new Error(error.message || 'Failed to find admin.');
  }
};

const dashboardOverview = async () => {
  try {
    const totalUsers = await User.countDocuments();
    const totalActiveUsers = await User.countDocuments({ isActive: true });
    const totalInactiveUsers = await User.countDocuments({ isActive: false });
    return { totalUsers, totalActiveUsers, totalInactiveUsers };
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch dashboard overview.');
  }
};

export default {
  findByMobile,
  dashboardOverview
};
