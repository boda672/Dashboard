const mongoose = require("mongoose");
const validator = require("validator");
const CustomerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      lowercase: true,
      validate(val) {
        if (!validator.isEmail(val))
          throw new Error("This is not an email format... Please try again");
      },
    },
  },
  { timestamps: true }
);
const OrdersSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  },
  { timestamps: true }
);
const SalesSchema = new mongoose.Schema(
  {
    totalamount: {
      type: Number,
      min: 1,
      required: true,
    },
    orderId: { type: mongoose.Schema.ObjectId, ref: "Order", required: true },
  },
  { timestamps: true }
);
const Customer = mongoose.model("Customer", CustomerSchema);
const Order = mongoose.model("Order", OrdersSchema);
const Sales = mongoose.model("Sales", SalesSchema);

module.exports = {
  Customer,
  Order,
  Sales,
};
