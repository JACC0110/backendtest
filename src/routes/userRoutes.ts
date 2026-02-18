import { Router } from "express";
import { UserProfileController } from "../controllers/UserProfileController";

const router = Router();
const profileController = new UserProfileController();

// CRUD perfiles
router.get("/", (req, res) => profileController.findAll(req, res));
router.get("/:id", (req, res) => profileController.findById(req, res));
router.post("/:userId", (req, res) => profileController.create(req, res));
router.put("/:id", (req, res) => profileController.update(req, res));
router.delete("/:id", (req, res) => profileController.delete(req, res));

export default router;
