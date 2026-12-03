import {Router} from 'express';
const router = Router();

import produtoRoutes from './produtoRoutes.js';

router.use('/produtos', produtoRoutes);

export default router;