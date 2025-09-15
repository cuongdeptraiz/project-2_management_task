const express = require("express");

const route = express.Router();

const chat_Controller = require("../../controllers/admin/chat.controller");

const authMiddleware = require("../../middlewares/admin/auth.middleware");
// call controller

// [GET] /admin/api/chat
route.get("/", chat_Controller.getAllChat);
module.exports = route;
