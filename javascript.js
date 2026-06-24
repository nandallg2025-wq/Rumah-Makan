let cart = [];

function addToCart(nama, harga) {
    cart.push({ nama, harga });
    renderCart();
}

function renderCart() {
    let list = document.getElementById("cartItems");
    let total = 0;
    list.innerHTML = "";
    cart.forEach((item, index) => {
        total += item.harga;
        list.innerHTML += `<li>${item.nama} - Rp${item.harga} <button onclick="removeItem(${index})">❌</button></li>`;
    });
    document.getElementById("total").innerText = "Rp" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function clearCart() {
    cart = [];
    renderCart();
}

function checkoutWA() {
    let pesan = "Halo, saya ingin pesan:%0A";
    cart.forEach(item => {
        pesan += `${item.nama} - Rp${item.harga}%0A`;
    });
    window.open(`https://wa.me/6281213752972?text=${pesan}`, '_blank');
}