// Nhúng
const Task = require("../../models/task.model");
const pagination_Helper = require("../../../helpers/pagination.helper");
const search_Helper = require("../../../helpers/search.helper");
const { login } = require("./user.controller");
// code...
//[GET] /admin/api/task
module.exports.getAllTask = async (req, res) => {
  try {
    const Find = {
      deleted: false,
      // $or: [
      //   {
      //     createdBy: req.user.id,
      //   },
      //   {
      //     listUser: req.user.id,
      //   },
      // ],
    };
    const Sort = {};
    //lọc theo trạng thái
    if (req.query.status) {
      Find.status = req.query.status;
    }
    // kết thúc lọc theo trạng thái

    //lọc theo tiêu chí
    if (req.query.sortKey && req.query.sortValue) {
      Sort[req.query.sortKey] = req.query.sortValue;
    }
    // kết thúc lọc theo tiêu chí

    //phân trang
    const PaginationComponent = {
      limit: 20,
      currentPage: 1,
    };
    const CountRecordTask = await Task.countDocuments(Find);
    const objPaginationTask = pagination_Helper(
      PaginationComponent,
      req.query,
      CountRecordTask
    );
    // kết thúc phân trang
    // tìm kiếm
    const SearchTaskbyTitle = search_Helper(req.query);
    if (req.query.keyword) {
      Find.title = SearchTaskbyTitle.regex;
    }
    // kết thúc tìm kiếm
    const ListRecordTask = await Task.find(Find)
      .sort(Sort)
      .limit(objPaginationTask.limit)
      .skip(objPaginationTask.skip);
    res.json({
      code: 200,
      data: ListRecordTask,
      totalRecord: CountRecordTask,
      limit: PaginationComponent.limit,
      currentPage: PaginationComponent.currentPage,
    });
  } catch (error) {
    res.json("Không tìm thấy bản ghi!", error);
  }
};
//[GET] /admin/api/task/detail/:taskId
module.exports.getTaskbyId = async (req, res) => {
  try {
    const TaskId = req.params.taskId;
    const ListRecordTask = await Task.find({
      _id: TaskId,
      deleted: false,
    }).select("title status content difficulty timeStart timeFinish");
    res.json({
      code: 200,
      data: ListRecordTask,
    });
  } catch (error) {
    res.json("Không tìm thấy!", error);
  }
};
// [PATCH] /admin/api/task/change-status/:taskId
module.exports.changeStatusTaskbyId = async (req, res) => {
  try {
    const TaskId = req.params.taskId;
    const ChangeStatusTask = req.body.status;
    await Task.updateOne(
      {
        _id: TaskId,
      },
      {
        status: ChangeStatusTask,
      }
    );
    res.json({
      code: 200,
      message: "Cập nhật trạng thái thành công!",
    });
  } catch (error) {
    res.json("Cập nhật trạng thái không thành công!", error);
  }
};
// [PATCH] /admin/api/task/change-multi
module.exports.changeMultiTask = async (req, res) => {
  try {
    const { ids, key, value } = req.body;
    switch (key) {
      case "status":
        await Task.updateMany(
          {
            _id: { $in: ids },
          },
          {
            status: value,
          }
        );
        res.json({
          code: 200,
          message: "Cập nhật trạng thái thành công!",
        });
        break;
      case "delete":
        await Task.updateMany(
          {
            _id: { $in: ids },
          },
          {
            deleted: value,
            deletedAt: new Date(),
          }
        );
        res.json({
          code: 200,
          message: "Xóa thành công!",
        });
        break;
      default:
        res.json({
          message: "Không tồn tại!",
        });
        break;
    }
  } catch (error) {
    res.json("Lỗi! ", error);
  }
};
// [POST] /admin/api/task/create
module.exports.createTask = async (req, res) => {
  try {
    // req.body.createdBy = req.user.id;
    const taskNew = new Task(req.body);
    await taskNew.save();
    res.json({
      code: 200,
      message: "Thêm mới thành công!",
    });
  } catch (error) {
    res.json("Không thành công!", error);
  }
};
// [PATCH] /admin/api/task/update/:taskId
module.exports.updateTask = async (req, res) => {
  try {
    const taskId = req.params.taskId;
    await Task.updateOne(
      {
        _id: taskId,
      },
      req.body
    );
    res.json({
      code: 200,
      message: "Cập nhật thành công!",
    });
  } catch (error) {
    res.json("Cập nhật không thành công!", error);
  }
};
// [DELETE] /admin/api/task/delete/:taskId
module.exports.deleteTask = async (req, res) => {
  try {
    const taskId = req.params.taskId;
    await Task.updateOne(
      {
        _id: taskId,
      },
      {
        deleted: true,
        deletedAt: new Date(),
      }
    );
    res.json({
      code: 200,
      message: "Xóa thành công!",
    });
  } catch (error) {
    res.json("Xóa không thành công!", error);
  }
};
