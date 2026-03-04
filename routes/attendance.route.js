var express = require("express");
var router = express.Router();
const attendanceController = require("../controllers/attendance.controller");

/* GET all attendances */
router.get("/attendances", attendanceController.getAttendances);
router.get("/attendances/:id", attendanceController.getAttendanceById);

/* GET attendances by student */
router.get(
  "/attendances/student/:studentid",
  attendanceController.getAttendancesByStudent,
);

/* GET attendances by teacher */
router.get(
  "/attendances/teacher/:teacherid",
  attendanceController.getAttendancesByTeacher,
);

/* GET attendances by subject */
router.get(
  "/attendances/subject/:subjectid",
  attendanceController.getAttendancesBySubject,
);

/* GET attendances by date */
router.get(
  "/attendances/date/:date",
  attendanceController.getAttendancesByDate,
);

/* POST a new attendance */
router.post("/attendance", attendanceController.createAttendance);

/* PUT update an attendance */
router.put("/attendance/:attendentid", attendanceController.updateAttendance);

/* DELETE an attendance */
router.delete(
  "/attendance/:attendentid",
  attendanceController.deleteAttendance,
);

module.exports = router;
