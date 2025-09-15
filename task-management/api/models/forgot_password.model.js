const mongoose = require("mongoose");
//
let forgotPasswordSchema = new mongoose.Schema(
  {
    email: String,
    otp: String,
    expireAt: {
      type: Date,
      expires: 1800,
    },
  },
  {
    timestamps: true,
  }
);

const forgotPassword = mongoose.model(
  "forgotPassword",
  forgotPasswordSchema,
  "forgot-password"
);

module.exports = forgotPassword;
