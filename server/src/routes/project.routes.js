import { Router } from 'express';
import { getProjects, createProject, getProject, updateProject, deleteProject, getCommunityProjects, publishProject } from '../controllers/project.controller.js';
import authenticate from '../middleware/auth.middleware.js';

const router = Router();

// Public route (must be before authenticate middleware)
router.get('/community', getCommunityProjects);

// Protected routes
router.use(authenticate);

router.get('/', getProjects);
router.post('/', createProject);
router.patch('/:id/publish', publishProject);
router.get('/:id', getProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

export default router;