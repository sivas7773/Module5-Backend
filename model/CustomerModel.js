// id, name, contact_info, status

const mongoose = require("mongoose");
const AutoIncrement = require("mongoose-sequence")(mongoose);

const CustomerSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["Finished", "Assingned", "Pending"],
  },
});

CustomerSchema.plugin(AutoIncrement, { inc_field: "customerId" });
const CustomerModel = mongoose.model("Customer", CustomerSchema);
module.exports = CustomerModel;
