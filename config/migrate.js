const Sequelize = require("./database");
const Attendance = require("../models/attendance.model");
const Class = require("../models/class.model");
const Student = require("../models/student.model");
const Subject = require("../models/subject.model");
const Teacher = require("../models/teacher.model");
const User = require("../models/user.model");

(async () => {
  try {
    await Sequelize.authenticate();
    console.log("Database connected");

    await Sequelize.sync({ alter: true });
    console.log("Migration completed successfully");

    process.exit();
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
})();
