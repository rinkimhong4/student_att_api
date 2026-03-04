const { Teacher, Subject, Attendance } = require("../models/index.model");
const ApiError = require("../utils/ApiError.util");
const ApiResponse = require("../utils/ApiResponse.util");

exports.getTeachers = async (req, res, next) => {
  try {
    const teachers = await Teacher.findAll({
      include: [
        {
          model: Attendance,
          as: "attendances",
          attributes: ["attendentid", "att_date", "att_status"],
        },
      ],
      attributes: ["teacherid", "teachername"],
    });
    ApiResponse.success(res, teachers, "Teachers fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getTeacherById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findByPk(id, {
      include: [
        {
          model: Attendance,
          as: "attendances",
          attributes: ["attendentid", "att_date", "att_status"],
        },
      ],
    });
    ApiResponse.success(res, teacher, "Teacher fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.createTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.create(req.body);
    ApiResponse.success(res, teacher, "Teacher created");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.updateTeacher = async (req, res, next) => {
  try {
    const { teacherid } = req.params;
    const teacher = await Teacher.update(req.body, {
      where: { teacherid },
    });
    ApiResponse.success(res, teacher, "Teacher updated");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.deleteTeacher = async (req, res, next) => {
  try {
    const { teacherid } = req.params;
    const teacher = await Teacher.destroy({
      where: { teacherid },
    });
    ApiResponse.success(res, teacher, "Teacher deleted");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};
