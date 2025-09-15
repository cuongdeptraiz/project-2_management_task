const User = require("../../models/user.model");
const md5 = require("md5");
const random = require("../../../helpers/random");
const sendMail = require("../../../helpers/sendMail.helper");
const forgotPassword = require("../../models/forgot_password.model");
//code...
// [POST] /admin/api/user/register
module.exports.register = async (req, res) => {
  try {
    if (req.body) {
      const user = await User.findOne({
        deleted: false,
        email: req.body.email,
      });
      if (!user) {
        req.body.password = md5(req.body.password);
        const userNew = new User(req.body);
        res.cookie("tokenUser", userNew.tokenUser);
        await userNew.save();
        res.json({
          code: 200,
          data: userNew,
          message: "Đăng ký thành công",
        });
      } else {
        res.json({
          code: 404,
          message: "Tài khoản đã tồn tại!",
        });
      }
    }
  } catch (error) {
    res.json({
      code: 404,
      message: "Đăng ký không thành công",
    });
  }
};
// [POST] /admin/api/user/login
module.exports.login = async (req, res) => {
  try {
    if (req.body) {
      const isPassword = md5(req.body.password);
      const user = await User.findOne({
        deleted: false,
        email: req.body.email,
        password: isPassword,
      });
      if (user) {
        res.cookie("tokenUser", user.tokenUser);
        res.json({
          code: 200,
          message: "Đăng nhap thành công",
          token: user.tokenUser,
        });
      } else {
        res.json({
          code: 400,
          message: "Tài khoản hoặc mật khẩu không chính xác!",
        });
      }
    }
  } catch (error) {
    res.json({
      code: 404,
      message: "Lỗi!",
    });
  }
};
// [POST] /admin/api/user/password/forgot
module.exports.forgotPassword = async (req, res) => {
  try {
    if (req.body) {
      const email = req.body.email;
      const otp = random.generateRandomNumber(4);
      const user = await User.findOne({
        deleted: false,
        email: email,
      });
      if (!user) {
        res.json({
          code: 404,
          message: "Email khong ton tai",
        });
      } else {
        const existForgotPassword = await forgotPassword.findOne({
          email: email,
        });
        if (existForgotPassword) {
          res.json({
            code: 404,
            message: "Vui lòng chờ 3 phút để gửi email",
          });
        } else {
          // lưu data vào db
          const objForgotPassword = {
            email: email,
            otp: otp,
            expireAt: Date.now() + 3000,
          };
          const forgotPasswordNew = new forgotPassword(objForgotPassword);
          await forgotPasswordNew.save();
          // Gửi otp qua email user
          const subject = "Mã OTP xác minh lấy lại mật khẩu";
          const html = `
              Mã OTP để lấy lại mật khẩu là <b>${otp}</b>. Thời gian sử dụng là 3 phút
          `;
          sendMail.sendMail(email, subject, html);
          res.json({
            code: 200,
            data: forgotPasswordNew,
            message: "Đã gửi mã OTP qua email",
          });
        }
      }
    }
  } catch (error) {
    res.json({
      code: 404,
      message: "Lỗi!",
    });
  }
};
// [POST] /admin/api/user/password/otp
module.exports.otpPassword = async (req, res) => {
  try {
    if (req.body) {
      const email = req.body.email;
      const otp = req.body.otp;
      const existForgotPassword = await forgotPassword.findOne({
        email: email,
        otp: otp,
      });
      const user = await User.findOne({
        email: email,
        deleted: false,
      });
      res.cookie("tokenUser", user.tokenUser);
      if (existForgotPassword) {
        res.json({
          code: 200,
          tokenUser: user.tokenUser,
          message: "OTP chính xác",
        });
      } else {
        res.json({
          code: 400,
          message: "OTP không chính xác",
        });
      }
    }
  } catch (error) {
    res.json({
      code: 404,
      message: "Lỗi!",
    });
  }
};
// [POST] /admin/api/user/password/reset
module.exports.resetPassword = async (req, res) => {
  try {
    if (req.body) {
      const tokenUser = req.cookies.tokenUser;
      const password = md5(req.body.password);
      const existUser = await User.findOne({
        tokenUser: tokenUser,
      });
      if (password != existUser.password) {
        await User.updateOne(
          {
            tokenUser: tokenUser,
          },
          {
            password: password,
          }
        );
        res.json({
          code: 200,
          message: "Cập nhật mật khẩu thành công",
        });
      } else {
        res.json({
          code: 400,
          message: "Mật khẩu đã tồn tại",
        });
      }
    } else {
      res.json({
        code: 400,
        message: "Cập nhật mật khẩu không thành công",
      });
    }
  } catch (error) {
    res.json({
      code: 404,
      message: "Lỗi!",
    });
  }
};
// [GET] /admin/api/user/detail
module.exports.detailUser = async (req, res) => {
  try {
    res.json({
      code: 200,
      message: "Đã lấy được thông tin chi tiết",
      data: req.user,
    });
  } catch (error) {
    res.json({
      code: 404,
      message: "Lỗi!",
    });
  }
};
// [GET] /admin/api/user/getAllUser
module.exports.getAllUser = async (req, res) => {
  try {
    const getAllUser = await User.find({
      deleted: false,
    }).select("full_name email");
    res.json({
      code: 200,
      message: "Đã lấy được danh sách user",
      data: getAllUser,
    });
  } catch (error) {
    res.json({
      code: 404,
      message: "Lỗi!",
    });
  }
};
