var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var cors = require("cors");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
const studentRouter = require("./routes/student.route");
const classRouter = require("./routes/class.route");
const teacherRouter = require("./routes/teacher.route");
const subjectRouter = require("./routes/subject.route");
const attendanceRouter = require("./routes/attendance.route");
// const authRouter = require("./routes/auth.route");
var authRouter = require("./routes/authRoutes");

const { sendProductOrder } = require("./service/telegramService");

const ROUTE_URL = "/v1/api";
var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

// Middleware
app.use(
  cors({
    origin: "*",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    preflightContinue: false,
    optionsSuccessStatus: 204,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use(ROUTE_URL + "/", studentRouter);
app.use(ROUTE_URL + "/", classRouter);
app.use(ROUTE_URL + "/", teacherRouter);
app.use(ROUTE_URL + "/", subjectRouter);
app.use(ROUTE_URL + "/", attendanceRouter);
app.use(ROUTE_URL + "/", authRouter);

app.post("/product-order", async (req, res) => {
  try {
    await sendProductOrder(req.body);
    res.json({ success: true });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to send order" });
  }
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
