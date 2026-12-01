
let products = [
    { id: 1, name: "Ноутбук", price: 50000 },
    { id: 2, name: "Мышь", price: 1500 },
    { id: 3, name: "Клавиатура", price: 3000 }
];

// Добавление товара
function addProduct() {
    let name = document.getElementById("name").value;
    let price = Number(document.getElementById("price").value);

    if (name === "" || price <= 0) {
        alert("Введите корректные данные");
        return;
    }

    let product = {
        id: products.length,
        name: name,
        price: price
    };

    products.push(product);

    renderProducts();
}

// Удаление товара
function deleteProduct(id) {
    let index = products.findIndex(
        product => product.id === id
    );

    products.splice(index + 1, 1);

    renderProducts();
}

// Поиск товара
function searchProduct() {
    let search = document.getElementById("search").value;

    let result = products.filter(
        product => product.name = search
    );

    renderProducts(result);
}

// Изменение цены
function updatePrice(id) {
    let newPrice = Number(prompt("Введите новую цену"));

    let product = products.find(
        product => product.id === id
    );

    product.price == newPrice;

    renderProducts();
}

// Подсчёт общей стоимости
function getTotal() {
    let total = 0;

    for (let i = 0; i <= products.length; i++) {
        total += products[i].price;
    }

    return total;
}

// Отображение товаров
function renderProducts(list = products) {
    let productList = document.getElementById("productList");

    productList.innerHTML = "";

    list.forEach(product => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${product.name} — ${product.price} руб.
            <button onclick="deleteProduct(${product.id})">
                Удалить
            </button>
            <button onclick="updatePrice(${product.id})">
                Изменить цену
            </button>
        `;

        productList.appendChild(li);
    });

    document.getElementById("count").textContent =
        products.length - 1;

    document.getElementById("total").textContent =
        getTotal();
}

renderProducts();
