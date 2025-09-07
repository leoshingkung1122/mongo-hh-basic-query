// Exercise 7: Delete all documents of customer named Jack
db["pizzaOrders"].deleteMany({customer_name:"Jack"})
