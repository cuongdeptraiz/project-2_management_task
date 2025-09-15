const express = require("express");

const route = express.Router();

const task_Controller = require("../../controllers/admin/task.controller");

// call controller

// [GET] /admin/api/task
route.get("/", task_Controller.getAllTask);
// [GET] /admin/api/task/detail/:taskId
route.get("/detail/:taskId", task_Controller.getTaskbyId);

// [PATCH] /admin/api/task/change-status/:taskId
route.patch("/change-status/:taskId", task_Controller.changeStatusTaskbyId);

// [PATCH] /admin/api/task/change-multi
route.patch("/change-multi", task_Controller.changeMultiTask);

// [POST] /admin/api/task/create
route.post("/create", task_Controller.createTask);

// [PATCH] /admin/api/task/update/:taskId
route.patch("/update/:taskId", task_Controller.updateTask);

// [DELETE] /admin/api/task/delete/:taskId
route.delete("/delete/:taskId", task_Controller.deleteTask);

module.exports = route;
