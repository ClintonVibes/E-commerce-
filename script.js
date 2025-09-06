// A simple array of product objects
const products = [
    { id: 1, name: 'T-shirt', price: 25, image: 'https://via.placeholder.com/150/0d6efd/FFFFFF?text=T-shirt' },
    { id: 2, name: 'Jeans', price: 50, image: 'https://via.placeholder.com/150/6c757d/FFFFFF?text=Jeans' },
    { id: 3, name: 'Sneakers', price: 80, image: 'https://via.placeholder.com/150/dc3545/FFFFFF?text=Sneakers' },
    { id: 4, name: 'Jacket', price: 100, image: 'https://via.placeholder.com/150/28a745/FFFFFF?text=Jacket' },
];

let cart = []; // The shopping cart array

const productList = document.getElementById('product-list');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');

// Function to render products dynamically
function renderProducts() {
    productList.innerHTML = ''; // Clear existing content
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('col-md-4', 'mb-4');
        productCard.innerHTML = `
            <div class="card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text"><strong>$${product.price}</strong></p>
                    <button class="btn btn-primary mt-auto add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `;
        productList.appendChild(productCard);
    });
}

// Function to update the shopping cart display
function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
        li.innerHTML = `
            ${item.name} <span class="badge bg-primary rounded-pill">$${item.price}</span>
        `;
        cartItemsContainer.appendChild(li);
        total += item.price;
    });

    cartTotalSpan.textContent = total;
    cartCountSpan.textContent = cart.length;
}

// Event listener for adding items to the cart
productList.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = parseInt(e.target.dataset.productId);
        const productToAdd = products.find(p => p.id === productId);
        if (productToAdd) {
            cart.push(productToAdd);
            updateCart();
            alert(`${productToAdd.name} has been added to your cart!`);
        }
    }
});

// Initial render
renderProducts();
