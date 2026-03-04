const {
  Attendance,
  Student,
  Teacher,
  Subject,
} = require("../models/index.model");
const ApiError = require("../utils/ApiError.util");
const ApiResponse = require("../utils/ApiResponse.util");

exports.getAttendances = async (req, res, next) => {
  try {
    const attendances = await Attendance.findAll({
      include: [
        {
          model: Student,
          as: "student",
          attributes: ["studentid", "studentnamekh", "studentname"],
        },
        {
          model: Teacher,
          as: "teacher",
          attributes: ["teacherid", "teachername"],
        },
        {
          model: Subject,
          as: "subject",
          attributes: ["subjectid", "subjectname"],
        },
      ],
    });
    ApiResponse.success(res, attendances, "Attendances fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getAttendanceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const attendance = await Attendance.findByPk(id, {
      include: [
        {
          model: Student,
          as: "student",
          attributes: ["studentid", "studentnamekh", "studentname"],
        },
        {
          model: Teacher,
          as: "teacher",
          attributes: ["teacherid", "teachername"],
        },
        {
          model: Subject,
          as: "subject",
          attributes: ["subjectid", "subjectname"],
        },
      ],
    });
    ApiResponse.success(res, attendance, "Attendance fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.createAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.create(req.body);
    ApiResponse.success(res, attendance, "Attendance created");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.updateAttendance = async (req, res, next) => {
  try {
    const { attendentid } = req.params;
    const attendance = await Attendance.update(req.body, {
      where: { attendentid },
    });
    ApiResponse.success(res, attendance, "Attendance updated");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.deleteAttendance = async (req, res, next) => {
  try {
    const { attendentid } = req.params;
    const attendance = await Attendance.destroy({
      where: { attendentid },
    });
    ApiResponse.success(res, attendance, "Attendance deleted");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getAttendancesByStudent = async (req, res, next) => {
  try {
    const { studentid } = req.params;
    const attendances = await Attendance.findAll({
      where: { studentid },
      include: [
        {
          model: Teacher,
          as: "teacher",
          attributes: ["teacherid", "teachername"],
        },
        {
          model: Subject,
          as: "subject",
          attributes: ["subjectid", "subjectname"],
        },
      ],
    });
    ApiResponse.success(res, attendances, "Attendances fetched by student");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getAttendancesByTeacher = async (req, res, next) => {
  try {
    const { teacherid } = req.params;
    const attendances = await Attendance.findAll({
      where: { teacherid },
      include: [
        {
          model: Student,
          as: "student",
          attributes: ["studentid", "studentnamekh", "studentname"],
        },
        {
          model: Subject,
          as: "subject",
          attributes: ["subjectid", "subjectname"],
        },
      ],
    });
    ApiResponse.success(res, attendances, "Attendances fetched by teacher");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getAttendancesBySubject = async (req, res, next) => {
  try {
    const { subjectid } = req.params;
    const attendances = await Attendance.findAll({
      where: { subjectid },
      include: [
        {
          model: Student,
          as: "student",
          attributes: ["studentid", "studentnamekh", "studentname"],
        },
        {
          model: Teacher,
          as: "teacher",
          attributes: ["teacherid", "teachername"],
        },
      ],
    });
    ApiResponse.success(res, attendances, "Attendances fetched by subject");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getAttendancesByDate = async (req, res, next) => {
  try {
    const { date } = req.params;
    const attendances = await Attendance.findAll({
      where: { att_date: date },
      include: [
        {
          model: Student,
          as: "student",
          attributes: ["studentid", "studentnamekh", "studentname"],
        },
        {
          model: Teacher,
          as: "teacher",
          attributes: ["teacherid", "teachername"],
        },
        {
          model: Subject,
          as: "subject",
          attributes: ["subjectid", "subjectname"],
        },
      ],
    });
    ApiResponse.success(res, attendances, "Attendances fetched by date");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};
