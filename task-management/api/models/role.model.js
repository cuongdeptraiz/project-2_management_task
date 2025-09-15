const mongoose = require("mongoose");
//
let roleSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    permisson: {
      type: Array,
      default: [],
    },
    deleted: {
      type: String,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Role = mongoose.model("Role", roleSchema, "role");

module.exports = Role;
