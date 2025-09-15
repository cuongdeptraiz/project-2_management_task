const Role = require("../../models/role.model");
//code...
module.exports.getAllRole = async (req, res) => {
  const getAllRole = await Role.find({});
  res.json({
    code: 200,
    data: getAllRole,
  });
};
module.exports.createRole = async (req, res) => {
  const role = new Role(req.body);
  await role.save();
  res.json({
    code: 200,
    data: role,
  });
};
module.exports.permisson = async (req, res) => {
  try {
    const data = req.body;

    for (const item of data) {
      await Role.updateOne({ _id: item.id }, { permisson: item.permissions });
    }

    res.json({
      code: 200,
      data,
      message: "Cập nhật quyền thành công",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Lỗi server khi cập nhật quyền",
    });
  }
};
