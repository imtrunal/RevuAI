import { Router } from 'express';
const router = Router();
import planController from '../controllers/plan.controller.js';

router.post('/', planController.createPlan);

router.put('/:id', planController.updatePlan);

router.get('/', planController.getAllPlans);

router.delete('/:id', planController.deletePlan);

export default router;
