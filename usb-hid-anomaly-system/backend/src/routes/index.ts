import { Router } from 'express';
import { getDevices, getDeviceById } from '../controllers/deviceController';

const router = Router();

router.get('/devices', getDevices);
router.get('/devices/:id', getDeviceById);

export default router;