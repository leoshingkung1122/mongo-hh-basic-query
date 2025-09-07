// Exercise 3: Sort data by total_price (desc) and created_at (asc)
// Sort by total_price from high to low
db["pizzaOrders"].find({}).sort({total_price:-1})

// Sort by created_at from oldest to newest
db["pizzaOrders"].find({}).sort({created_at:1})
