class ApiResponse {
  constructor(statusCode, data, message = null) {
    this.status = statusCode;
    this.data = data;
    this.message = message;
  }

  static success(res, data, message = "Success", statusCode = 200) {
    return res
      .status(statusCode)
      .json(new ApiResponse(statusCode, data, message));
  }

  static created(res, data, message = "Created") {
    return res.status(201).json(new ApiResponse(201, data, message));
  }

  static noContent(res, message = "No Content") {
    return res.status(204).json(new ApiResponse(204, null, message));
  }
}

module.exports = ApiResponse;
