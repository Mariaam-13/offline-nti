const courseControlers = require("../controlers/course-controlers");
const express = require("express");

const router = express.Router()


router
.route("/")
.get(courseControlers.getAllCourses)
.post(courseControlers.createCourses);

router
.route("/:id")
.get(courseControlers.getById)
.patch(courseControlers.updateCourse)
.delete(courseControlers.deleteCourse);


module.exports = router;