const User = require("../models/User");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const enrolledCourses = await Enrollment.find({
      user: req.user._id,
    });

    const enrolledCourseIds = enrolledCourses.map(
      (item) => item.course.toString()
    );

    const allCourses = await Course.find();

    const recommendedCourses = allCourses.filter((course) => {
      const skillMatch = course.tags.some((tag) =>
        user.skills.includes(tag)
      );

      const interestMatch = user.interests.includes(
        course.category
      );

      const notEnrolled = !enrolledCourseIds.includes(
        course._id.toString()
      );

      return (skillMatch || interestMatch) && notEnrolled;
    });

    res.json(recommendedCourses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getRecommendations,
};