import { Router } from 'express';
const router = Router();
import authController from '../controllers/auth.controller.js';

router.post('/login', authController.adminLogin);

router.post('/logout', authController.adminLogout);

router.get('/dashboard-overview', authController.dashboardOverview);

export default router;
