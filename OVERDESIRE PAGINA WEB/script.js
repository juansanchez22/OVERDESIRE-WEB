// === CONFIGURACIÓN INICIAL ===
const WHATSAPP_NUMBER = "573174899336"; 

const products = [
    { id: 1, name: "THE FUTURE IS NOW", price: 210000, image: "thefutureisnowfrente.png", hoverImage: "thefutureisnowtrasero.png" },
    { id: 2, name: "THE WORLD IS MINE", price: 85.00, image: "theworldisminefrente.png", hoverImage: "theworldisminetrasero.png", desc: "French Terry 400GSM. Capucha doble.", status: "low-stock" },
    { id: 3, name: "WAR & PEACE", price: 95.00, image: "warypeacefrente.png", hoverImage: "warypeacetrasero.png", desc: "Nylon repelente al agua. 6 bolsillos.", status: "sold-out" },
    { id: 4, name: "ARABE", price: 120.00, image: "arabicfrente.png", hoverImage: "arabictrasero.png", desc: "Aislamiento térmico. Cuello alto.", status: "available" },
    { id: 5, name: "COLD CHRISTMAS", price: 110000, image: "coldchristtmasfrente.png", hoverImage: "coldchristtmastrasero.png" },
    { id: 6, name: "TAKE RIST AND CHASE", price: 110000, image: "takeristandchase.png" },
    { id: 7, name: "GOATS PARADISE", price: 110000, image: "goatsparadisefrente.png", hoverImage: "goatsparadisetrasero.png" },
];

const womenProducts = [
    { id: 8, name: "WOMEN ESSENTIAL TEE", price: 110000, image: "thefutureisnowfrente.png", hoverImage: "thefutureisnowtrasero.png", desc: "100% Heavyweight Cotton.", status: "available" },
    { id: 9, name: "WOMEN OVERSIZED", price: 110000, image: "coldchristtmasfrente.png", hoverImage: "coldchristtmastrasero.png", desc: "Drop 01. Edición limitada.", status: "low-stock" },
];

function showSection(section) {
    document.querySelectorAll('.drop-tab').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.drop-tab[onclick="showSection('${section}')"]`).classList.add('active');

    if (section === 'men') {
        document.getElementById('product-list').style.display = 'grid';
        document.getElementById('women-list').style.display = 'none';
    } else {
        document.getElementById('product-list').style.display = 'none';
        document.getElementById('women-list').style.display = 'grid';
    }
}

function renderWomenProducts() {
    const womenList = document.getElementById('women-list');
    if (!womenList) return;
    womenList.innerHTML = '';

    womenProducts.forEach(product => {
        let badgeHTML = "";
        let btnHTML = `<button class="btn-black" onclick="addToCartFromWomen(${product.id}, document.getElementById('wsize-${product.id}').value)">ADD TO CART</button>`;

        if (product.status === "sold-out") {
            badgeHTML = `<div class="badge sold-out">SOLD OUT</div>`;
            btnHTML = `<button class="btn-black" disabled>SOLD OUT</button>`;
        } else if (product.status === "low-stock") {
            badgeHTML = `<div class="badge low-stock">LOW STOCK</div>`;
        }

        const productDiv = document.createElement('div');
        productDiv.className = 'product-card';
        productDiv.innerHTML = `
            <div class="img-container">
                ${badgeHTML}
                <img class="img-main" src="${product.image}" alt="${product.name}">
                <img class="img-hover" src="${product.hoverImage || product.image}" alt="${product.name} back">
                <div class="hover-btn-wrapper">${btnHTML}</div>
            </div>
            <div class="product-info">
                <div class="product-info-header">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toLocaleString()}</p>
                </div>
                <p class="product-desc">${product.desc || ''}</p>
                <select id="wsize-${product.id}" class="size-selector" ${product.status === 'sold-out' ? 'disabled' : ''}>
                    <option value="S">SIZE: S</option>
                    <option value="M" selected>SIZE: M</option>
                    <option value="L">SIZE: L</option>
                    <option value="XL">SIZE: XL</option>
                    <option value="XXL">SIZE: XXL</option>
                </select>
                <button class="btn-size-guide" onclick="openModal('size-modal-women')">[ VER GUÍA DE TALLAS ]</button>
            </div>
        `;
        womenList.appendChild(productDiv);
    });
}

function addToCartFromWomen(productId, size) {
    const product = womenProducts.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) { existingItem.quantity++; }
    else { cart.push({ ...product, size: size, quantity: 1 }); }
    updateCartUI();
    const drawer = document.getElementById('cart-drawer');
    if (!drawer.classList.contains('active')) { toggleCart(); }
}
const archiveProducts = [
    { id: 101, name: "VINTAGE WASHED TEE", price: 35.00, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80", hoverImage: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80", desc: "Drop 00 — Edición lavada. 100% Algodón.", status: "low-stock" },
    { id: 102, name: "CLASSIC CREWNECK", price: 70.00, image: "https://images.unsplash.com/photo-1572495641004-28421ae52e52?auto=format&fit=crop&w=600&q=80", hoverImage: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80", desc: "Drop 00 — Fleece 320GSM. Fit regular.", status: "sold-out" },
    { id: 103, name: "UTILITY VEST 00", price: 80.00, image: "https://images.unsplash.com/photo-1545594861-3bef4369f765?auto=format&fit=crop&w=600&q=80", hoverImage: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80", desc: "Drop 00 — Nylon. Múltiples bolsillos.", status: "available" },
];

// ✅ MEMORIA DEL CARRITO FUNCIONAL
let cart = JSON.parse(localStorage.getItem('ovrgld_cart')) || [];

function renderProducts() {
    const productList = document.getElementById('product-list');
    if (!productList) return;
    productList.innerHTML = ''; 
    
    products.forEach(product => {
        let badgeHTML = "";
        let btnHTML = `<button class="btn-black" onclick="addToCart(${product.id}, document.getElementById('size-${product.id}').value)">ADD TO CART</button>`;
        
        if (product.status === "sold-out") {
            badgeHTML = `<div class="badge sold-out">SOLD OUT</div>`;
            btnHTML = `<button class="btn-black" disabled>SOLD OUT</button>`;
        } else if (product.status === "low-stock") {
            badgeHTML = `<div class="badge low-stock">LOW STOCK</div>`;
        }

        const productDiv = document.createElement('div');
        productDiv.className = 'product-card';
        productDiv.innerHTML = `
            <div class="img-container">
                ${badgeHTML}
                <img class="img-main" src="${product.image}" alt="${product.name}">
                <img class="img-hover" src="${product.hoverImage}" alt="${product.name} back">
                <div class="hover-btn-wrapper">${btnHTML}</div>
            </div>
            <div class="product-info">
                <div class="product-info-header">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                </div>
                <p class="product-desc">${product.desc}</p>
                <select id="size-${product.id}" class="size-selector" ${product.status === 'sold-out' ? 'disabled' : ''}>
                    <option value="S">SIZE: S</option>
                    <option value="M" selected>SIZE: M</option>
                    <option value="L">SIZE: L</option>
                    <option value="XL">SIZE: XL</option>
                    <option value="XXL">SIZE: XXL</option>
                </select>
                <button class="btn-size-guide" onclick="openModal('size-modal')">[ VER GUÍA DE TALLAS ]</button>
            </div>
        `;
        productList.appendChild(productDiv);
    });
}

function renderArchiveProducts() {
    const archiveList = document.getElementById('archive-list');
    if (!archiveList) return;
    archiveList.innerHTML = '';

    archiveProducts.forEach(product => {
        let badgeHTML = `<div class="badge" style="background:#fff; color:#000; border:2px solid #000;">DROP 00</div>`;
        let btnHTML = `<button class="btn-black" onclick="addToCartFromArchive(${product.id}, document.getElementById('arch-size-${product.id}').value)">ADD TO CART</button>`;

        if (product.status === "sold-out") {
            badgeHTML = `<div class="badge sold-out">SOLD OUT</div>`;
            btnHTML = `<button class="btn-black" disabled>SOLD OUT</button>`;
        } else if (product.status === "low-stock") {
            badgeHTML = `<div class="badge low-stock">LOW STOCK</div>`;
        }

        const productDiv = document.createElement('div');
        productDiv.className = 'product-card';
        productDiv.innerHTML = `
            <div class="img-container">
                ${badgeHTML}
                <img class="img-main" src="${product.image}" alt="${product.name}">
                <img class="img-hover" src="${product.hoverImage}" alt="${product.name} back">
                <div class="hover-btn-wrapper">${btnHTML}</div>
            </div>
            <div class="product-info">
                <div class="product-info-header">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                </div>
                <p class="product-desc">${product.desc}</p>
                <select id="arch-size-${product.id}" class="size-selector" ${product.status === 'sold-out' ? 'disabled' : ''}>
                    <option value="S">SIZE: S</option>
                    <option value="M" selected>SIZE: M</option>
                    <option value="L">SIZE: L</option>
                    <option value="XL">SIZE: XL</option>
                    <option value="XXL">SIZE: XXL</option>
                </select>
                <button class="btn-size-guide" onclick="openModal('size-modal')">[ VER GUÍA DE TALLAS ]</button>
            </div>
        `;
        archiveList.appendChild(productDiv);
    });
}

function toggleMobileMenu() { document.getElementById('mobile-nav').classList.toggle('active'); }

function openModal(modalId) {
    document.getElementById('info-modal-overlay').classList.add('active');
    document.getElementById(modalId).classList.add('active');
}

function closeAllModals() {
    document.getElementById('info-modal-overlay').classList.remove('active');
    document.getElementById('size-modal').classList.remove('active');
    document.getElementById('shipping-modal').classList.remove('active');
    document.getElementById('returns-modal').classList.remove('active');
    document.getElementById('size-modal-women').classList.remove('active');
}

function addToCart(productId, size) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) { existingItem.quantity++; } 
    else { cart.push({ ...product, size: size, quantity: 1 }); }
    
    updateCartUI();
    const drawer = document.getElementById('cart-drawer');
    if (!drawer.classList.contains('active')) { toggleCart(); }
}

function addToCartFromArchive(productId, size) {
    const product = archiveProducts.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) { existingItem.quantity++; } 
    else { cart.push({ ...product, size: size, quantity: 1 }); }
    
    updateCartUI();
    const drawer = document.getElementById('cart-drawer');
    if (!drawer.classList.contains('active')) { toggleCart(); }
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) { cart.splice(index, 1); }
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    // ✅ GUARDA EL CARRITO EN LA MEMORIA DEL NAVEGADOR
    localStorage.setItem('ovrgld_cart', JSON.stringify(cart));

    const cartItemsDiv = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalPriceSpan = document.getElementById('total-price');
    const cartFooter = document.getElementById('cart-footer');

    if(!cartItemsDiv || !cartCount || !totalPriceSpan || !cartFooter) return;

    cartItemsDiv.innerHTML = "";
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div style="text-align:center; margin-top:3rem;">
                <p style="font-family: var(--font-heading); font-size:2rem; color:#ccc;">BAG IS EMPTY</p>
                <button class="btn-keep-shopping" onclick="toggleCart()">SEGUIR COMPRANDO</button>
            </div>`;
        cartFooter.style.display = "none"; 
    } else {
        cartFooter.style.display = "block"; 
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <div style="flex:1;">
                        <div style="font-family: var(--font-heading); font-size:1.3rem; letter-spacing:1px;">${item.name}</div>
                        <div style="color: #666; font-size: 0.85rem; font-weight: 600; margin-top: 4px;">TALLA: ${item.size}</div>
                        <div class="qty-control">
                            <button class="qty-btn" onclick="changeQuantity(${index}, -1)">−</button>
                            <span class="qty-number">${item.quantity}</span>
                            <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${index})">[ REMOVER ]</button>
                    </div>
                    <div style="font-weight:900; font-size:1rem; margin-left: 1rem;">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
            `;
        });
    }

    cartCount.innerText = count;
    totalPriceSpan.innerText = total.toFixed(2);
}

function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

function sendToWhatsApp() {
    if (cart.length === 0) return;
    let message = "🔥 *NUEVO PEDIDO OVRGLD* 🔥\n\n";
    let total = 0;
    cart.forEach(item => {
        message += `▪ ${item.quantity}x ${item.name} *(Talla: ${item.size})* - $${(item.price * item.quantity).toFixed(2)}\n`;
        total += item.price * item.quantity;
    });
    message += `\n*TOTAL: $${total.toFixed(2)}*\n\nProcedo con la confirmación de pago y envío. 🚀`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}

const dropDate = new Date("2026-04-30T20:00:00").getTime();
function updateCountdown() {
    const countdownElement = document.getElementById("drop-countdown");
    if (!countdownElement) return; 

    const distance = dropDate - new Date().getTime();
    if (distance < 0) {
        countdownElement.innerHTML = `<p style="font-family: var(--font-body); font-weight: 300; font-size: 1.2rem; letter-spacing: 4px; color: var(--white); text-transform: uppercase;">THE COLLECTION IS NOW LIVE.</p>`;
        return;
    }
    document.getElementById("cd-days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
    document.getElementById("cd-hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
    document.getElementById("cd-minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
    document.getElementById("cd-seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
}

// ✅ INICIALIZADOR SEGURO
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById('product-list')) renderProducts();
    if (document.getElementById('archive-list')) renderArchiveProducts();
    if (document.getElementById('women-list')) renderWomenProducts(); 
    updateCartUI(); // Carga la memoria del carrito
});

setInterval(() => {
    if (document.getElementById("drop-countdown")) updateCountdown();
}, 1000);