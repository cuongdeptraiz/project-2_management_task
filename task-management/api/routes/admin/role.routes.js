const express = require("express");

const route = express.Router();

const role_Controller = require("../../controllers/admin/role.controller");

// call controller

// [GET] /admin/api/role
route.get("/", role_Controller.getAllRole);
// [POST] /admin/api/role/create
route.post("/create", role_Controller.createRole);
// [PATCH] /admin/api/role/permisson
route.patch("/permisson", role_Controller.permisson);
module.exports = route;
