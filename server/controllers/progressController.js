const Progress = require("../models/Progress");

const getProgress = async (
  req,
  res
) => {
  try {
    const progress =
      await Progress.find({
        user: req.user._id,
      }).populate("course");

    res.json(progress);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateProgress = async (
  req,
  res
) => {
  try {
    const { progress } = req.body;

    const updated =
      await Progress.findByIdAndUpdate(
        req.params.id,
        { progress },
        { new: true }
      );

    res.json(updated);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getProgress,
  updateProgress,
};