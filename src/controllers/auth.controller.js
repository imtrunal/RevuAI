import status from 'http-status';
import authService from '../services/auth.service.js';
import { errorResponse, successResponse } from '../utils/apiResponse.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { CONFIG } from '../config/config.js';

const adminLogin = async (req, res) => {
  try {
    const admin = await authService.findByMobile(req.body.mobile);
    if (!admin) {
      return errorResponse(req, res, status.NOT_FOUND, 'Wrong credentials.');
    }

    const isMatch = await bcrypt.compare(req.body.password, admin.password);
    if (!isMatch) {
      return errorResponse(req, res, status.BAD_REQUEST, 'Invalid password.');
    }

    const token = jwt.sign({ id: admin._id }, CONFIG.jwtSecret, {
      expiresIn: '24h',
    });

    res.cookie('adminToken', token, {
      httpOnly: true,
      secure: CONFIG.nodeEnv === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    });

    return successResponse(
      req,
      res,
      status.OK,
      'Admin login successfully.',
      admin,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const adminLogout = async (req, res) => {
  try {
    res.clearCookie('adminToken', {
      httpOnly: true,
      secure: CONFIG.nodeEnv === 'production',
      sameSite: 'strict',
      path: '/',
    });

    console.log("LOGOUT");

    return successResponse(
      req,
      res,
      status.OK,
      'Admin Logout successfully.',
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

const dashboardOverview = async (req, res) => {
  try {
    const overview = await authService.dashboardOverview();
    
    return successResponse(
      req,
      res,
      status.OK,
      'Dashboard overview fetched successfully.',
      overview,
    );
  } catch (error) {
    console.error(error);
    return errorResponse(req, res, status.INTERNAL_SERVER_ERROR, error.message);
  }
};

export default {
  adminLogin,
  adminLogout,
  dashboardOverview,
};
