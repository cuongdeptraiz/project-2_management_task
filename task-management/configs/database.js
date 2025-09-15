// Nhúng mongoose
const mongoose = require("mongoose");

// export connect
module.exports.connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connect Success");
  } catch (error) {
    console.log("Connect Error: ", error);
  }
};
// end export connect
