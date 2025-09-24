import express, { Router } from "express";
import { userRegistration } from "../controllers/auth.controller";

const router: Router = express.Router();


router.post("/registration-user", userRegistration);

export default router;
