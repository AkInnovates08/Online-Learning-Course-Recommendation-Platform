const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Course = require("./models/Course");
const courses = require("./sampleData/courses");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    await Course.deleteMany();

    await Course.insertMany(courses);

    console.log("Sample Courses Inserted");

    process.exit();
  })
  .catch((error) => {
    console.log(error);
  });