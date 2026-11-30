const DISCOUNT = 0.15;
const icons = { Electronics: '💻', Apparel: '👕', Home: '☕' };

let products = [];
let cart = [];
let isNewStudent = localStorage.getItem('newStudent') === 'yes';

function money(n) {
    return '$' + n.toFixed(2);
}

function finalPrice(price) {
    if (isNewStudent) {
        return price * (1 - DISCOUNT);
    }
    return price;
}

function showWelcome() {
    const box = document.getElementById('welcome');
    const text = document.getElementById('welcome-text');
    const answered = localStorage.getItem('newStudent');

    if (isNewStudent) {
        text.textContent = 'Welcome, new student! 15% off is applied to every product.';
        document.getElementById('yes-btn').style.display = 'none';
        document.getElementById('no-btn').style.display = 'none';
    } else if (answered === 'no') {
        box.style.display = 'none';
    }
}

function showProducts() {
    const list = document.getElementById('product-list');
    list.innerHTML = '';

    products.forEach(product => {
        const div = document.createElement('div');
        div.classList.add('product', product.category);

        let priceHtml = '<p class="price">' + money(product.price) + '</p>';
        if (isNewStudent) {
            priceHtml = '<p class="price"><s>' + money(product.price) + '</s> <b>' + money(finalPrice(product.price)) + '</b></p>';
        }

        let stockHtml = '<button>Add to Cart</button>';
        if (!product.inStock) {
            stockHtml = '<button disabled>Out of Stock</button>';
        }

        div.innerHTML = '<div class="icon">' + icons[product.category] + '</div>' +
            '<h3>' + product.name + '</h3>' +
            '<p class="category">' + product.category + '</p>' +
            priceHtml + stockHtml;

        div.querySelector('button').addEventListener('click', () => {
            cart.push(product);
            showCart();
        });

        list.appendChild(div);
    });
}

function showCart() {
    const items = document.getElementById('cart-items');
    items.innerHTML = '';

    let total = 0;
    let original = 0;

    cart.forEach(product => {
        const li = document.createElement('li');
        li.textContent = product.name + ' - ' + money(finalPrice(product.price));
        items.appendChild(li);
        total += finalPrice(product.price);
        original += product.price;
    });

    document.getElementById('cart-count').textContent = cart.length;
    document.getElementById('cart-total').textContent = 'Total: ' + money(total);

    if (isNewStudent && cart.length > 0) {
        document.getElementById('cart-saved').textContent = 'You saved ' + money(original - total) + ' with the new student discount!';
    } else {
        document.getElementById('cart-saved').textContent = '';
    }
}

function setStudent(answer) {
    localStorage.setItem('newStudent', answer);
    isNewStudent = answer === 'yes';
    showWelcome();
    showProducts();
    showCart();
}

document.addEventListener('DOMContentLoaded', () => {

    document.getElementById('yes-btn').addEventListener('click', () => setStudent('yes'));
    document.getElementById('no-btn').addEventListener('click', () => setStudent('no'));

    document.getElementById('clear-btn').addEventListener('click', () => {
        cart = [];
        showCart();
    });

    document.getElementById('contact-form').addEventListener('submit', e => {
        e.preventDefault();
        document.getElementById('contact-msg').textContent = 'Thanks! We got your message.';
        e.target.reset();
    });

    showWelcome();

    fetch('products.json')
        .then(res => res.json())
        .then(data => {
            products = data;
            showProducts();
            showCart();
        })
        .catch(() => {
            document.getElementById('product-list').textContent = 'Could not load products.';
        });

});
