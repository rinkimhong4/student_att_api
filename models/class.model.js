const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Class = sequelize.define(
  "Class",
  {
    classid: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    classname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "class",
    timestamps: false,
  },
);

module.exports = Class;
