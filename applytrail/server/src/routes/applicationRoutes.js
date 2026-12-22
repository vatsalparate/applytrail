import { Router } from 'express';
import * as ctrl from '../controllers/applicationController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createApplicationSchema, updateApplicationSchema, statusSchema, listQuerySchema } from '../validators/schemas.js';

const router = Router();
router.use(requireAuth);

router.get('/', validate(listQuerySchema, 'query'), ctrl.listApplications);
router.post('/', validate(createApplicationSchema), ctrl.createApplication);
router.get('/stats', ctrl.getStats); // must stay above '/:id'
router.get('/:id', ctrl.getApplication);
router.put('/:id', validate(updateApplicationSchema), ctrl.updateApplication);
router.patch('/:id/status', validate(statusSchema), ctrl.updateStatus);
router.delete('/:id', ctrl.deleteApplication);

export default router;
