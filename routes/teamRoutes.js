import express from "express";
import {
  createTeam,
  getTeams,
  getTeam,
  inviteMember,
  removeMember,
  deleteTeam,
  getTeamAnalytics
} from "../controllers/teamController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createTeam);
router.get("/", authMiddleware, getTeams);
router.get("/:teamId", authMiddleware, getTeam);
router.get("/:teamId/analytics", authMiddleware, getTeamAnalytics);
router.post("/:teamId/invite", authMiddleware, inviteMember);
router.delete("/:teamId/member/:userId", authMiddleware, removeMember);
router.delete("/:teamId", authMiddleware, deleteTeam);

export default router;