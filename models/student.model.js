const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Student = sequelize.define(
  "Student",
  {
    studentid: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    studentnamekh: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    studentname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gender: {
      type: DataTypes.CHAR(1),
    },
    classid: {
      type: DataTypes.INTEGER,
    },
  },
  {
    tableName: "student",
    timestamps: false,
  },
);

module.exports = Student;
