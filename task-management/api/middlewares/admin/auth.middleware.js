const User = require("../../models/user.model");
//code...
module.exports.requireAuth = async (req, res, next) => {
  if (req.headers.authorization) {
    const tokenUser = req.headers.authorization.split(" ")[1];
    const existUserbyToken = await User.findOne({
      tokenUser: tokenUser,
      deleted: false,
    }).select("-password -tokenUser");
    if (existUserbyToken) {
      req.user = existUserbyToken;
      res.locals.user = existUserbyToken;
      next();
    } else {
      res.json({
        code: 400,
        message: "Không tồn tại người dùng này!",
      });
    }
  } else {
    res.json({
      code: 400,
      message: "Vui lòng đăng nhập!",
    });
  }
};
