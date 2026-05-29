const Enrollment = require("../models/Enrollment");
const Progress = require("../models/Progress");

const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    const existingEnrollment =
      await Enrollment.findOne({
        user: req.user._id,
        course: courseId,
      });

    if (existingEnrollment) {
      return res.status(400).json({
        message: "Already enrolled",
      });
    }

    const enrollment =
      await Enrollment.create({
        user: req.user._id,
        course: courseId,
      });

    await Progress.create({
      user: req.user._id,
      course: courseId,
      progress: 0,
    });

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getEnrolledCourses = async (
  req,
  res
) => {
  try {
    const enrollments =
      await Enrollment.find({
        user: req.user._id,
      }).populate("course");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  enrollCourse,
  getEnrolledCourses,
};