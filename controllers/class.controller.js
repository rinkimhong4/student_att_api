const { Class, Student, Subject } = require("../models/index.model");
const ApiError = require("../utils/ApiError.util");
const ApiResponse = require("../utils/ApiResponse.util");

exports.getClasses = async (req, res, next) => {
  try {
    const classes = await Class.findAll();
    ApiResponse.success(res, classes, "Classes fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.getClassesById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const classes = await Class.findByPk(id);
    ApiResponse.success(res, classes, "Classes fetched");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.createClass = async (req, res, next) => {
  try {
    const classes = await Class.create(req.body);
    ApiResponse.success(res, classes, "Classes created");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.updateClass = async (req, res, next) => {
  try {
    const { classid } = req.params;
    const classes = await Class.update(req.body, {
      where: { classid },
    });
    ApiResponse.success(res, classes, "Classes updated");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};

exports.deleteClass = async (req, res, next) => {
  try {
    const { classid } = req.params;
    const classes = await Class.destroy({
      where: { classid },
    });
    ApiResponse.success(res, classes, "Classes deleted");
  } catch (error) {
    next(ApiError.internal(error.message));
  }
};
