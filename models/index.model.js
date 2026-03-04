const sequelize = require("../config/database");

const Class = require("./class.model");
const Student = require("./student.model");
const Teacher = require("./teacher.model");
const Subject = require("./subject.model");
const Attendance = require("./attendance.model");
const User = require("./user.model");

// Class relationships
Class.hasMany(Student, { foreignKey: "classid", as: "students" });
Student.belongsTo(Class, { foreignKey: "classid", as: "class" });

// Student relationships
Student.hasMany(Attendance, { foreignKey: "studentid", as: "attendances" });
Attendance.belongsTo(Student, { foreignKey: "studentid", as: "student" });

// Teacher relationships
Teacher.hasMany(Attendance, { foreignKey: "teacherid", as: "attendances" });
Attendance.belongsTo(Teacher, { foreignKey: "teacherid", as: "teacher" });

// Subject relationships
Subject.hasMany(Attendance, { foreignKey: "subjectid", as: "attendances" });
Attendance.belongsTo(Subject, { foreignKey: "subjectid", as: "subject" });

// Additional potential relationships
// Teacher may teach subjects
Teacher.belongsToMany(Subject, {
  through: "TeacherSubject",
  foreignKey: "teacherid",
  otherKey: "subjectid",
  as: "subjects",
});
Subject.belongsToMany(Teacher, {
  through: "TeacherSubject",
  foreignKey: "subjectid",
  otherKey: "teacherid",
  as: "teachers",
});

// Class may have subjects
Class.belongsToMany(Subject, {
  through: "ClassSubject",
  foreignKey: "classid",
  otherKey: "subjectid",
  as: "subjects",
});
Subject.belongsToMany(Class, {
  through: "ClassSubject",
  foreignKey: "subjectid",
  otherKey: "classid",
  as: "classes",
});

module.exports = {
  sequelize,
  Class,
  Student,
  Teacher,
  Subject,
  Attendance,
  User,
};
