// id, name, contact_info, status

const mongoose = require("mongoose");
const AutoIncrement = require("mongoose-sequence")(mongoose);

const TaskSchema = mongoose.Schema({
  Task: {
    type: String,
    required: true,
  },
  AssignedTo: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["Finished", "Assingned", "Pending"],
  },
});

TaskSchema.plugin(AutoIncrement, { inc_field: "TaskId" });
const TaskModel = mongoose.model("tasks", TaskSchema);
module.exports = TaskModel;
