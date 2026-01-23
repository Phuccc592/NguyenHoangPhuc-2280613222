function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

const products = [
    new Product(1, "iPhone 15", 25000000, 10, "Smartphone", true),
    new Product(2, "Samsung S24", 22000000, 0, "Smartphone", true),
    new Product(3, "MacBook M3", 35000000, 5, "Laptop", true),
    new Product(4, "Dell XPS 15", 32000000, 8, "Laptop", false),
    new Product(5, "Tai nghe Sony", 5000000, 20, "Accessories", true),
    new Product(6, "Chuột Magic Mouse", 2000000, 15, "Accessories", true)
];

const nameAndPriceList = products.map(p => ({ name: p.name, price: p.price }));
console.log("Câu 3 - Tên và Giá:", nameAndPriceList);

const availableProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4 - Sản phẩm còn hàng:", availableProducts);

const hasExpensive = products.some(p => p.price > 30000000);
console.log("Câu 5 - Có SP > 30tr:", hasExpensive);

const allAccAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log("Câu 6 - Phụ kiện đều đang bán:", allAccAvailable);

const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
console.log("Câu 7 - Tổng giá trị kho:", totalValue.toLocaleString(), "VND");

console.log("Câu 8 - Duyệt for...of:");
for (const p of products) {
    console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Hết hàng"}`);
}

console.log("Câu 9 - Duyệt for...in:");
for (const key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}

const finalCheck = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
console.log("Câu 10 - SP đang bán & còn hàng:", finalCheck);

function renderUI() {
    const tableBody = document.getElementById('product-table');
    const totalValueEl = document.getElementById('total-value');
    const expensiveEl = document.getElementById('expensive-check');
    const accEl = document.getElementById('acc-check');
    const availableList = document.getElementById('available-list');

    tableBody.innerHTML = products.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.price.toLocaleString()}</td>
            <td>${p.quantity}</td>
            <td><span class="badge bg-secondary">${p.category}</span></td>
            <td>${p.isAvailable ? '<span class="text-success">✔ Đang bán</span>' : '<span class="text-danger">✘ Ngừng bán</span>'}</td>
        </tr>
    `).join('');

    totalValueEl.innerText = totalValue.toLocaleString();

    expensiveEl.innerHTML = hasExpensive ? '<b class="text-success">Có</b>' : 'Không';
    accEl.innerHTML = allAccAvailable ? '<b class="text-success">Đã sẵn sàng</b>' : 'Chưa sẵn sàng';

    availableList.innerHTML = finalCheck.map(name => `<li>${name}</li>`).join('');
}

document.addEventListener('DOMContentLoaded', renderUI);