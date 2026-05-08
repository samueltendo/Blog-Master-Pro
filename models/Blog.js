const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema({
  title: String,
  description: String,
  approveStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  dateCreated: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Blog", BlogSchema);