import express from 'express'
import upload from '../middleware/uploadMiddleware.js';
import { analyzeMeal } from '../controllers/analyzeController.js';

const router = express.Router()


router.post("/analyze", upload.single("image"), analyzeMeal)


        
export default router;