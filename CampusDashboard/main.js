document.addEventListener('DOMContentLoaded', () => {

    fetch('products/products.json')
        .then(res => res.json())
        .then(products => {

            const productList = document.getElementById('product-list');

            products.forEach(product => {

                const div = document.createElement('div');
                div.classList.add('product');

                div.innerHTML = `
                    <img src="${product.image}">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p>$${product.price}</p>
                    <button>Add to Cart</button>
                `;

                productList.appendChild(div);
            });
        });

});