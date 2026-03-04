var express = require("express");
var router = express.Router();
const studentController = require("../controllers/student.controller");
const auth = require("../middlewares/auth.middleware");
/* GET all students */
router.get("/students", auth, studentController.getStudents);
router.get("/students/:id", studentController.getStudentsById);

/* GET students by class */
router.get("/students/class/:classname", studentController.getStudentsByClass);

/* POST a new student */
router.post("/students", studentController.createStudent);

/* PUT update a student */
router.put("/students/:studentid", studentController.updateStudent);

/* DELETE a student */
router.delete("/students/:studentid", studentController.deleteStudent);

module.exports = router;
