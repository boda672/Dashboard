const express = require("express");
const router = express.Router();
const { Customer, Order, Sales } = require("../moudle/dashboard");
// to post a new customer
router.post("/customers", async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.status(200).send(customer);
  } catch (e) {
    res.status(400).send(e.message);
  }
});
//to get a specific customer
router.get("/customers/:id", async (req, res) => {
  try {
    const ID = req.params.id;
    const customer = await Customer.findById(ID);
    if (!customer) throw new Error("ID is wrong");
    res.status(200).send(customer);
  } catch (e) {
    res.status(400).send(e.message);
  }
});
//to get all customers
router.get("/customers", async (req, res) => {
  try {
    const customer = await Customer.find();
    res.status(200).send(customer);
  } catch (e) {
    res.status(400).send(e.message);
  }
});
//to post a new order
router.post("/orders", async (req, res) => {
  try {
    const customer = await Customer.findById(req.body.customerId);
    if (!customer) throw new Error("This id it is not found");
    const order = new Order(req.body);
    await order.save();
    res.status(200).send(order);
  } catch (e) {
    res.status(400).send(e.message);
  }
});
//to get all orders & customers
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().populate("customerId", "name email -_id");
    res.status(200).send(orders);
  } catch (e) {
    res.status(400).send(e.message);
  }
});
//to get all orders & customers
router.get("/orders/:id", async (req, res) => {
  try {
    const ID = req.params.id;
    const order = await Order.findById(ID).populate(
      "customerId",
      "name email -_id"
    );
    if (!order) return new Error("wrong id");
    res.status(200).send(order);
  } catch (e) {
    res.status(400).send(e.message);
  }
});

router.post("/sales", async (req, res) => {
  try {
    const order = await Order.findById(req.body.orderId)
    if(!order)
     return new Error("Invalid order id")
    const sales = new Sales(req.body)
    await sales.save()
    res.status(200).send(sales)
  } catch (e) {
    res.status(400).send(e.message)
  }
});
// for sales 
router.get("/dashboard", async (req, res) => {
  try {
    const dashboardData = await Sales.aggregate([
      {
        $lookup: {
          from: "orders",
          localField: "orderId",
          foreignField: "_id",
          as: "order"
        }
      },
      { $unwind: "$order" },
      {
        $lookup: {
          from: "customers",
          localField: "order.customerId",
          foreignField: "_id",
          as: "customer"
        }
      },
      { $unwind: "$customer" },
      {
        $group: {
          _id: "$customer._id",
          name: { $first: "$customer.name" },
          totalSales: { $sum: "$totalamount" },
          ordersCount: { $sum: 1 }
        }
      }
    ]);
    res.status(200).send(dashboardData);
  } catch (e) {
    res.status(400).send(e.message);
  }
});
module.exports = router;
