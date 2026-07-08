import express from "express";
import {
  checkAuth,
  login,
  signup,
  updateProfile,
} from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/check", protectRoute, checkAuth);
router.put("/update-profile", protectRoute, updateProfile);

export default router;
