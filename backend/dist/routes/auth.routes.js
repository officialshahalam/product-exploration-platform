import express from "express";
import { userRegistration } from "../controllers/auth.controller.js";
const router = express.Router();
router.post("/registration-user", userRegistration);
export default router;
//# sourceMappingURL=auth.routes.js.map