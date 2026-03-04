// const { User } = require("../models/index.model");
// const ApiResponse = require("../utils/ApiResponse.util");
// const ApiError = require("../utils/ApiError.util");

// class AuthController {
//   // Register a new user
//   async register(req, res, next) {
//     try {
//       const { username, email, password, fullName, role = "admin" } = req.body;

//       // Validate input
//       if (!username || !email || !password || !fullName) {
//         throw new ApiError(400, "All fields are required");
//       }

//       // Check if username or email already exists
//       const existingUser = await User.findOne({
//         where: {
//           [Op.or]: [{ username: username }, { email: email }],
//         },
//       });

//       if (existingUser) {
//         throw new ApiError(409, "Username or email already exists");
//       }

//       // Create new user
//       const user = await User.create({
//         username,
//         email,
//         password, // Note: In production, you should hash the password
//         fullName,
//         role,
//       });

//       // Return user without password
//       const userWithoutPassword = {
//         id: user.id,
//         username: user.username,
//         email: user.email,
//         fullName: user.fullName,
//         role: user.role,
//         isActive: user.isActive,
//         createdAt: user.createdAt,
//         updatedAt: user.updatedAt,
//       };

//       return res
//         .status(201)
//         .json(
//           new ApiResponse(
//             201,
//             userWithoutPassword,
//             "User registered successfully",
//           ),
//         );
//     } catch (error) {
//       next(error);
//     }
//   }

//   // Login user
//   async login(req, res, next) {
//     try {
//       const { username, password } = req.body;

//       // Validate input
//       if (!username || !password) {
//         throw new ApiError(400, "Username and password are required");
//       }

//       // Find user by username or email
//       const user = await User.findOne({
//         where: {
//           [Op.or]: [{ username: username }, { email: username }],
//         },
//       });

//       if (!user) {
//         throw new ApiError(401, "Invalid username or password");
//       }

//       // Check if user is active
//       if (!user.isActive) {
//         throw new ApiError(401, "Account is deactivated");
//       }

//       // Check password (Note: In production, use bcrypt.compare)
//       if (user.password !== password) {
//         throw new ApiError(401, "Invalid username or password");
//       }

//       // Return user without password
//       const userWithoutPassword = {
//         id: user.id,
//         username: user.username,
//         email: user.email,
//         fullName: user.fullName,
//         role: user.role,
//         isActive: user.isActive,
//         createdAt: user.createdAt,
//         updatedAt: user.updatedAt,
//       };

//       return res
//         .status(200)
//         .json(new ApiResponse(200, userWithoutPassword, "Login successful"));
//     } catch (error) {
//       next(error);
//     }
//   }
// }

// // Add Sequelize Op for querying
// const { Op } = require("sequelize");

// module.exports = new AuthController();
