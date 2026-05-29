const express = require("express");

const {
  enrollCourse,
  getEnrolledCourses,
} = require(
  "../controllers/enrollmentController"
);

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, enrollCourse);

router.get(
  "/",
  protect,
  getEnrolledCourses
);

module.exports = router;