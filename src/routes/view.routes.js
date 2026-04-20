import { Router } from 'express';
import { authorization } from '../middlewares/auth.middleware.js';
import User from './../models/User.js';
import userController from '../controllers/user.controller.js';

const router = Router();


router.get('/', (req, res) => {
  if (req.cookies?.adminToken) {
    return res.redirect('/dashboard');
  }
  res.render('login');
});


router.get('/dashboard', authorization, (req, res) => {
  res.render('panel', { admin: req.admin });
});

router.get('/:companyId', userController.findUserByCompanyId);

export default router;
