const task_Route = require("./task.route");
const user_Route = require("./user.route");
const role_Route = require("./role.routes");
const chat_Route = require("./chat.route");

const system_Config = require("../../../configs/system");
const authMiddleware = require("../../middlewares/admin/auth.middleware");
// export route
module.exports = (app) => {
  const PATH_ADMIN = system_Config.prefixAdmin;

  app.use(PATH_ADMIN + "/api/task", task_Route);

  app.use(PATH_ADMIN + "/api/user", user_Route);

  app.use(PATH_ADMIN + "/api/role", role_Route);

  app.use(PATH_ADMIN + "/api/chat", chat_Route);
};
