const express = require("express");

const route = express.Router();

const user_Controller = require("../../controllers/admin/user.controller");

const authMiddleware = require("../../middlewares/admin/auth.middleware");

// call controller

// [POST] /admin/api/user/register
route.post("/register", user_Controller.register);

// [POST] /admin/api/user/login
route.post("/login", user_Controller.login);

// [POST] /admin/api/user/password/forgot
route.post("/password/forgot", user_Controller.forgotPassword);

// [POST] /admin/api/user/password/otp
route.post("/password/otp", user_Controller.otpPassword);

// [POST] /admin/api/user/password/reset
route.post("/password/reset", user_Controller.resetPassword);

// [GET] /admin/api/user/detail
route.get("/detail", authMiddleware.requireAuth, user_Controller.detailUser);

// [GET] /admin/api/user/getAllUser
route.get(
  "/getAllUser",
  authMiddleware.requireAuth,
  user_Controller.getAllUser
);
module.exports = route;
