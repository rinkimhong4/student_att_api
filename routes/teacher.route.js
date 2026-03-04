var express = require("express");
var router = express.Router();
const teacherController = require("../controllers/teacher.controller");

/* GET all teachers */
router.get("/teachers", teacherController.getTeachers);
router.get("/teachers/:id", teacherController.getTeacherById);

/* POST a new teacher */
router.post("/teacher", teacherController.createTeacher);

/* PUT update a teacher */
router.put("/teacher/:teacherid", teacherController.updateTeacher);

/* DELETE a teacher */
router.delete("/teacher/:teacherid", teacherController.deleteTeacher);

module.exports = router;
