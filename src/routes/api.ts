import express from 'express';
import dummyController from '../controllers/dummyControllers'

const router = express.Router();

router.get('/dummy', dummyController.dummy)

export default router;