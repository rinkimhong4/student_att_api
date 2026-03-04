var express = require("express");
var router = express.Router();
const subjectController = require("../controllers/subject.controller");

/* GET all subjects */
router.get("/subjects", subjectController.getSubjects);
router.get("/subjects/:id", subjectController.getSubjectById);

/* POST a new subject */
router.post("/subject", subjectController.createSubject);

/* PUT update a subject */
router.put("/subject/:subjectid", subjectController.updateSubject);

/* DELETE a subject */
router.delete("/subject/:subjectid", subjectController.deleteSubject);

module.exports = router;
