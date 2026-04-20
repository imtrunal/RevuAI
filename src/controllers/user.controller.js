import status from 'http-status';
import userService from '../services/user.service.js';
import { errorResponse, successResponse } from '../utils/apiResponse.js';
import planService from '../services/plan.service.js';

const addNewUser = async (req, res) => {
  try {
    const plan = await planService.findPlanById(req.body.planId);
    if (!plan) {
      return errorResponse(req, res, status.NOT_FOUND, 'Plan not found.');
    }
    const user = await userService.addUser(req.body);
    return successResponse(
      req,
      res,
      status.CREATED,
      'New user added successfully.',
      user,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const findUserById = async (req, res) => {
  try {
    const user = await userService.findUserId(req.params.id);

    if (!user) {
      return errorResponse(req, res, status.NOT_FOUND, 'User not found.');
    }

    return successResponse(
      req,
      res,
      status.OK,
      'User fetched successfully.',
      user,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const findUserByCompanyId = async (req, res) => {
  try {
    const user = await userService.findUserByCompanyId(req.params.companyId);

    if (!user) {
      return res.render('404', {
        title: 'Business Not Found',
        message:
          'This business profile does not exist. The link may be incorrect or the business may have been removed.',
      });
    }

    if (!user.isActive) {
      return res.render('404', {
        title: 'Page Deactivated',
        message:
          'This review page has been deactivated by the business. Please contact them directly to share your feedback.',
      });
    }

    return res.render('review-card', { user });
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await userService.findUserId(req.params.id);

    if (!user) {
      return errorResponse(req, res, status.NOT_FOUND, 'User not found.');
    }

    const updatedUser = await userService.updateUser(req.params.id, req.body);

    return successResponse(
      req,
      res,
      status.OK,
      'User updated successfully.',
      updatedUser,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const user = await userService.findUserId(req.params.id);

    if (!user) {
      return errorResponse(req, res, status.NOT_FOUND, 'User not found.');
    }

    const updatedUser = await userService.updateUserStatus(
      req.params.id,
      !user.isActive,
    );

    return successResponse(
      req,
      res,
      status.OK,
      'User status updated successfully.',
      updatedUser,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const listAllUser = async (req, res) => {
  try {
    const users = await userService.listAllUser();
    return res.render('users', { users });
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await userService.findUserId(req.params.id);

    if (!user) {
      return errorResponse(req, res, status.NOT_FOUND, 'User not found.');
    }

    const deleteUser = await userService.deleteUser(req.params.id);

    return successResponse(
      req,
      res,
      status.OK,
      'User deleted successfully.',
      deleteUser,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

export default {
  addNewUser,
  findUserById,
  findUserByCompanyId,
  updateUser,
  updateUserStatus,
  deleteUser,
  listAllUser,
};
