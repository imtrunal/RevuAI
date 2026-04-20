import status from 'http-status';
import { errorResponse, successResponse } from '../utils/apiResponse.js';
import planService from '../services/plan.service.js';

const createPlan = async (req, res) => {
  try {
    const plan = await planService.createPlan(req.body);
    return successResponse(
      req,
      res,
      status.CREATED,
      'Plan created successfully.',
      plan,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const updatePlan = async (req, res) => {
  try {
    const plan = await planService.findPlanById(req.params.id);
    if (!plan) {
      return errorResponse(req, res, status.NOT_FOUND, 'plan not found.');
    }
    const updatedPlan = await planService.updatePlan(req.params.id, req.body);
    return successResponse(
      req,
      res,
      status.CREATED,
      'Plan updated successfully.',
      updatedPlan,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const getAllPlans = async (req, res) => {
  try {
    const { type } = req.query;
    const plans = await planService.listAllPlans();
    if (type === 'api') {
      return successResponse(
        req,
        res,
        status.OK,
        'Plans fetched successfully.',
        plans
      );
    }
    return res.render('plans', { plans });
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const deletePlan = async (req, res) => {
  try {
    const plan = await planService.findPlanById(req.params.id);
    if (!plan) {
      return errorResponse(req, res, status.NOT_FOUND, 'plan not found.');
    }
    const deletedPlan = await planService.deletePlan(req.params.id);
    return successResponse(
      req,
      res,
      status.CREATED,
      'Plan delete successfully.',
      deletedPlan,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

export default {
  createPlan,
  updatePlan,
  getAllPlans,
  deletePlan,
};
