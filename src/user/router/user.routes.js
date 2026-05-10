import { Router } from "express";
import userAuthRouter from "./user.auth.routes.js";

const router = Router();

router.use("/auth", userAuthRouter);

export default router;