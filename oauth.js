const express = require("express");
const { auth } = require("../middleware/auth");
const gamification = require("../services/gamification");

const router = express.Router();

router.get("/progress", auth, async (req, res, next) => {
  try {
    const progress = await gamification.getProgress(req.user.id);
    if (!progress) return res.status(404).json({ error: "User not found" });
    res.json(progress);
  } catch (err) { next(err); }
});

router.get("/leaderboard", auth, async (req, res, next) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);
    const leaderboard = await gamification.getLeaderboard(limit);
    res.json(leaderboard);
  } catch (err) { next(err); }
});

router.get("/achievements", auth, async (req, res, next) => {
  try {
    res.json(gamification.ACHIEVEMENTS);
  } catch (err) { next(err); }
});

router.post("/check", auth, async (req, res, next) => {
  try {
    const unlocked = await gamification.checkAchievements(req.user.id);
    res.json({ unlocked });
  } catch (err) { next(err); }
});

module.exports = router;
