//1
const user = {
     id: 101,
     name: "Ravi",
     preferences: {
     theme: "dark",
    language: "en"
    }
 };

 let copy={...user}
 copy.name="Sai"
 copy.preferences.theme="Thick"
// console.log(user)
// console.log(copy)


//2
const order = {
    orderId: "ORD1001",
    customer: {
      name: "Anita",
      address: {
        city: "Hyderabad",
        pincode: 500085
          }
    },
     items: [
          { product: "Laptop", price: 70000 }
           ]
 }

  let deepcopy=structuredClone(order)
  deepcopy.customer.address.city="Kolkatta"
  deepcopy.items[0].price="77000"
  console.log(order)