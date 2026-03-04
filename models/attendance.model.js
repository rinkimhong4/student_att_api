const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Attendance = sequelize.define("Attendance", {
  attendentid: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  teacherid: {
    type: DataTypes.INTEGER,
  },
  studentid: {
    type: DataTypes.INTEGER,
  },
  subjectid: {
    type: DataTypes.INTEGER,
  },
  att_date: {
    type: DataTypes.DATE,
  },
  att_status: {
    type: DataTypes.TINYINT, // 0: Absent, 1: Present, 2:AP
  },
}, {
  tableName: "attendent",
  timestamps: false,
});

module.exports = Attendance;
