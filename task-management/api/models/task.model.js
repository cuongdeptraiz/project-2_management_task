const mongoose = require("mongoose");
//tạo schema
const taskSchema = new mongoose.Schema(
  {
    title: String,
    status: String,
    difficulty: String,
    content: String,
    timeStart: Date,
    timeFinish: Date,
    createdAt: Date,
    updatedAt: Date,
    deletedAt: Date,
    createdBy: String,
    listUser: Array,
    taskParentId: String,
    deleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);
// Khởi tạo model
const Task = mongoose.model("Task", taskSchema, "task");

module.exports = Task;
