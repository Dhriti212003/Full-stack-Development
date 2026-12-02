const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const orderSchema = new Schema({
  item: {
    type: String,
  },
  price: {
    type: Number,
  },
});

const customerSchema = new Schema({
  name: String,
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

const addOrders = async () => {
  let res = await Order.insertMany([
    {
      item: "Samosa",
      price: 30,
    },
    {
      item: "chips",
      price: 20,
    },
    {
      item: "chocolate",
      price: 40,
    },
  ]);
  console.log(res);
};

const addCustomer = async () => {
  let cust1 = new Customer({
    name: "Neha",
  });

  let order1 = await Order.findOne({ item: "chips" });
  let order2 = await Order.findOne({ item: "chocolate" });

  if (order1) cust1.orders.push(order1);
  if (order2) cust1.orders.push(order2);

  let result = await cust1.save();
  console.log(result);
};

const run = async () => {
  await addOrders();
  await addCustomer();
};

run();
