import { Router } from 'express';
import * as urlController from "../controllers/urlController"


const router = Router();


router.post('/shorten', urlController.createShort);
router.get('/stats/:id', urlController.stats);
router.get('/:id', urlController.redirect);


export default router;