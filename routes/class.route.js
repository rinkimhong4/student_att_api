var express = require("express");
var router = express.Router();
const classController = require("../controllers/class.controller");

/* GET all students */
router.get("/class", classController.getClasses);
router.get("/class/:id", classController.getClassesById);
router.post("/class", classController.createClass);
router.put("/class/:classid", classController.updateClass);
router.delete("/class/:classid", classController.deleteClass);

module.exports = router;
