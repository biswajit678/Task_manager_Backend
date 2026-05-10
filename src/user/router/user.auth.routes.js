import { Router } from "express";
import { userAuthenticate } from "../../middleware/user.middleware.js";
import * as userAuthController from "../controllers/user.auth.controller.js";

const router = Router();

router.post("/signup", userAuthController.createAccount);

router.post("/login", userAuthController.login);

router.get("/profile", userAuthenticate, userAuthController.getProfile);

router.put("/profile/pic", userAuthenticate, userAuthController.updateProfilePicture);

export default router;