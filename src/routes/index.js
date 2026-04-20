import { Router } from 'express';
import viewRoutes from './view.routes.js';
import authRoutes from './auth.routes.js';
import reviewRoutes from './review.route.js';
import userRoutes from './user.routes.js';
import planRoutes from './plan.routes.js';
const routes = Router();

routes.use('/auth/admin', authRoutes);
routes.use('/reviews', reviewRoutes);
routes.use('/users', userRoutes);
routes.use('/plans', planRoutes);
routes.use('/', viewRoutes);

export default routes;
