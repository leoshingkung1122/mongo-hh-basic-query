// Exercise 6: Update operations

// Update 1: Update all documents of customer named Jack with updateMany
db["pizzaOrders"].updateMany({customer_name:"Jack"}, {$set:{isAdmin:false}})

// Update 2: Update all documents with updateMany
db["pizzaOrders"].updateMany({}, {$set:{country:"Thailand"}})

// Update 3: Update document of customer named M with updateOne and upsert
db["pizzaOrders"].updateOne(
  {customer_name:"M"}, 
  {$set:{
    "size": "large",
    "total_price": 200000,
    "quantity": 20,
    "customer_name": "M",
    "credit_card_type": "mastercard",
    "created_at": new Date("2022-01-01T10:48:40Z")
  }}, 
  {upsert:true}
)
