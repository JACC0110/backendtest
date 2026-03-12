import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { UserProfileController } from "../controllers/UserProfileController";

const router = Router();
const userController = new UserController();
const profileController = new UserProfileController();

// basic user endpoints
router.post("/login", (req, res) => userController.login(req, res));
router.get("/:id", (req, res) => userController.findById(req, res));

// keep profiles under a nested path to avoid conflict
router.get("/profile", (req, res) => profileController.findAll(req, res));
router.get("/profile/:id", (req, res) => profileController.findById(req, res));
router.post("/profile/:userId", (req, res) => profileController.create(req, res));
router.put("/profile/:id", (req, res) => profileController.update(req, res));
router.delete("/profile/:id", (req, res) => profileController.delete(req, res));

export default router;
