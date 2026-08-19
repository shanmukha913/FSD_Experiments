"use strict";
const createRegistryItem = (id, data) => {
    return {
        id: id,
        registeredAt: new Date(),
        payload: data
    };
};
function extractPayloads(items) {
    return items.map(item => item.payload);
}
let userRegistry1 = createRegistryItem(1, { username: "alice_dev", role: "admin" });
let userRegistry2 = createRegistryItem(2, { username: "bob_design", role: "user" });
let productRegistry1 = createRegistryItem(101, { title: "Laptop", price: 999 });
let productRegistry2 = createRegistryItem(102, { title: "Mouse", price: 49 });
const userList = [userRegistry1, userRegistry2]; // Type: RegistryItem<User>[]
const productList = [productRegistry1, productRegistry2]; // Type: RegistryItem<Product>[]
const allUsers = extractPayloads(userList);
const allProducts = extractPayloads(productList);
console.log("Extracted Users:", allUsers);
console.log("Extracted Products:", allProducts);
