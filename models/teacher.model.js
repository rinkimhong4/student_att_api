const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Teacher = sequelize.define("Teacher", {
  teacherid: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  teachername: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: "teacher",
  timestamps: false,
});

module.exports = Teacher;
