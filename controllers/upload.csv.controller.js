const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const Class = require("../models/class.model");
const Student = require("../models/student.model");

/**
 *       CSV file path
 */

const CSV_FILE = path.join(__dirname, "../public/file/StudentList.csv");

async function run() {
  if (!fs.existsSync(CSV_FILE)) {
    console.error("❌ CSV file not found:", CSV_FILE);
    process.exit(1);
  }

  const results = [];

  fs.createReadStream(CSV_FILE)
    .pipe(
      csv({
        mapHeaders: ({ header }) =>
          header
            .replace(/\uFEFF/g, "")
            .trim()
            .toLowerCase(),
      }),
    )
    .on("data", (row) => {
      results.push({
        classname: row["class"],
        firstName: row["first name"], // Khmer name
        lastName: row["last name"], // Latin name
        gender: row["gender"],
      });
    })
    .on("end", async () => {
      try {
        for (const row of results) {
          if (!row.classname) continue;

          const [classData] = await Class.findOrCreate({
            where: { classname: row.classname },
          });

          await Student.create({
            studentnamekh: row.firstName,
            studentname: row.lastName,
            gender: row.gender,
            classid: classData.classid,
          });
        }

        console.log("✅ CSV migration completed successfully");
        process.exit(0);
      } catch (err) {
        console.error("❌ Migration failed:", err.message);
        process.exit(1);
      }
    });
}

run();
