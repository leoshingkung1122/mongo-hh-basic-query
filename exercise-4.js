// Exercise 4: Query operators & Logical operators

// Query 1: Pizza < 5 trays AND paid with mastercard
db["pizzaOrders"].find({quantity:{$lt:5}, credit_card_type:"mastercard"})

// Query 2: Small pizza AND quantity between 1-5 trays
db["pizzaOrders"].find({size:"small", quantity:{$gte:1, $lte:5}})

// Query 3: Pizza > 10 trays AND NOT paid with credit card
db["pizzaOrders"].find({quantity:{$gt:10}, credit_card_type:null})
