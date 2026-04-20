import { Router } from 'express';
const router = Router();
import userController from '../controllers/user.controller.js';

router.post('/', userController.addNewUser);

router.put('/:id/status', userController.updateUserStatus);

router.put('/:id', userController.updateUser);

router.get('/', userController.listAllUser);

router.get('/:id', userController.findUserById);

router.delete('/:id', userController.deleteUser);

export default router;
