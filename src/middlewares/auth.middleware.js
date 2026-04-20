import Admin from '../models/Admin.js';
import status from 'http-status';
import jwt from 'jsonwebtoken';

export const authorization = async (req, res, next) => {
  try {
    const token =
      req.cookies?.adminToken || req.headers?.authorization?.split(' ')[1];
    
    if (!token) {
      return res.redirect('/');
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decode.id);

    if (!admin) {
      res.clearCookie('adminToken');
      return res.redirect('/');
    }

    req.admin = admin;
    res.locals.admin = admin;

    next();
  } catch (error) {
    res.clearCookie('adminToken');
    return res.redirect('/');
  }
};