const { Student, Class, Attendance } = require("../models/index.model");
const ApiError = require("../utils/ApiError.util");
const ApiResponse = require("../utils/ApiResponse.util");

exports.getStudents = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const { count, rows } = await Student.findAndCountAll({
      include: [
        { model: Class, as: "class", attributes: ["classid", "classname"] },
        {
          model: Attendance,
          as: "attendances",
          attributes: ["attendentid", "att_date", "att_status"],
        },
      ],
      attributes: [
        "studentid",
        "studentnamekh",
        "studentname",
        "gender",
        "classid",
      ],
      limit: limitNum,
      offset: offset,
    });

    ApiResponse.success(
      res,
      {
        data: rows,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(count / limitNum),
          totalCount: count,
          pageSize: limitNum,
        },
      },
      "Students fetched",
    );
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getStudentsByClass = async (req, res, next) => {
  try {
    const { classname } = req.params;

    const students = await Student.findAll({
      include: {
        model: Class,
        as: "class",
        attributes: ["classname"],
        where: { classname },
      },
      attributes: [
        "studentid",
        "studentnamekh",
        "studentname",
        "gender",
        "classid",
      ],
    });

    ApiResponse.success(res, students, "Students fetched by class");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getStudentsById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id, {
      include: [
        { model: Class, as: "class", attributes: ["classid", "classname"] },
        {
          model: Attendance,
          as: "attendances",
          attributes: ["attendentid", "att_date", "att_status"],
        },
      ],
    });
    ApiResponse.success(res, student, "Student fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    ApiResponse.success(res, student, "Student created");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    const { studentid } = req.params;
    await Student.update(req.body, {
      where: { studentid },
    });
    const updatedStudent = await Student.findByPk(studentid, {
      include: [
        { model: Class, as: "class", attributes: ["classid", "classname"] },
        {
          model: Attendance,
          as: "attendances",
          attributes: ["attendentid", "att_date", "att_status"],
        },
      ],
    });
    ApiResponse.success(res, updatedStudent, "Student updated");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const { studentid } = req.params;
    const deletedCount = await Student.destroy({
      where: { studentid },
    });
    ApiResponse.success(res, { deletedCount }, "Student deleted");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};
