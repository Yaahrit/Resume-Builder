import express from "express";
import { createResume, deletedResume, getPublicResumeById, GetResumeById, updateResume,getAllResumes } from "../controllers/resumeController.js";
import protect from "../middleware/authMiddlewares.js";
import { upload } from "../config/multer.js";

const resumeRouter = express.Router();

resumeRouter.post('/create',protect,createResume);
resumeRouter.put('/update',protect,upload.single('image'),updateResume);
resumeRouter.delete('/delete/:resumeId',protect,deletedResume);
resumeRouter.get('/get/:resumeId',protect,GetResumeById);
resumeRouter.get('/public/:resumeId',getPublicResumeById);
resumeRouter.get("/all", protect, getAllResumes);

export default resumeRouter;