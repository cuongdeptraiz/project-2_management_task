const Chat = require("../../models/chat.model");
const User = require("../../models/user.model");
//code...
module.exports.getAllChat = async (req, res) => {
  const getAllChat = await Chat.find({ deleted: false });

  const chatWithUser = [];

  for (const item of getAllChat) {
    const obj = item.toObject(); // convert sang plain object
    const getUserById = await User.findById(item.user_id).select("full_name");
    obj.infoUser = getUserById; // giờ mới thêm field được
    chatWithUser.push(obj);
  }

  res.json({
    code: 200,
    data: chatWithUser,
  });
};
