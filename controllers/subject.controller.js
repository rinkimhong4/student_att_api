const {
  Subject,
  Teacher,
  Class,
  Attendance,
} = require("../models/index.model");
const ApiError = require("../utils/ApiError.util");
const ApiResponse = require("../utils/ApiResponse.util");

exports.getSubjects = async (req, res, next) => {
  try {
    const subjects = await Subject.findAll({
      include: [
        {
          model: Attendance,
          as: "attendances",
          attributes: ["attendentid", "att_date", "att_status"],
        },
      ],
      attributes: ["subjectid", "subjectname"],
    });
    ApiResponse.success(res, subjects, "Subjects fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getSubjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const subject = await Subject.findByPk(id, {
      include: [
        {
          model: Attendance,
          as: "attendances",
          attributes: ["attendentid", "att_date", "att_status"],
        },
      ],
    });
    ApiResponse.success(res, subject, "Subject fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.createSubject = async (req, res, next) => {
  try {
    const subject = await Subject.create(req.body);
    ApiResponse.success(res, subject, "Subject created");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.updateSubject = async (req, res, next) => {
  try {
    const { subjectid } = req.params;
    const subject = await Subject.update(req.body, {
      where: { subjectid },
    });
    ApiResponse.success(res, subject, "Subject updated");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.deleteSubject = async (req, res, next) => {
  try {
    const { subjectid } = req.params;
    const subject = await Subject.destroy({
      where: { subjectid },
    });
    ApiResponse.success(res, subject, "Subject deleted");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};
