// Exercise 2: Use findOne to find customer named Zoe and transform to show only total_price and customer_name
db["pizzaOrders"].findOne({customer_name:"Zoe"}, {total_price:1, customer_name:1, _id:0})
