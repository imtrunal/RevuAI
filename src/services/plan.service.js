import Plan from '../models/Plan.js';

const createPlan = async (data) => {
  try {
    const plan = await Plan.create(data);
    return plan;
  } catch (error) {
    throw new Error(error.message || 'Failed to add plan.');
  }
};

const updatePlan = async (id, newData) => {
  try {
    const plan = await Plan.findByIdAndUpdate(id, newData, {
      returnDocument: 'after',
    });
    return plan;
  } catch (error) {
    throw new Error(error.message || 'Failed to update plan.');
  }
};

const findPlanById = async (id) => {
  try {
    return await Plan.findById(id);
  } catch (error) {
    throw new Error(error.message || 'Failed to find plan.');
  }
};

const listAllPlans = async () => {
  try {
    return await Plan.find().sort({ createdAt: -1 });
  } catch (error) {
    throw new Error(error.message || 'Failed to list plans.');
  }
};

const deletePlan = async (id) => {
  try {
    return await Plan.findByIdAndDelete(id);
  } catch (error) {
    throw new Error(error.message || 'Failed to delete plans.');
  }
};

export default {
  createPlan,
  updatePlan,
  findPlanById,
  listAllPlans,
  deletePlan,
};
