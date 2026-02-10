let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateUI();
}

function updateUI() {
    const list = document.getElementById("cartItems");
    const bonus = document.getElementById("bonusMsg");
    list.innerHTML = "";
    
    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerHTML = `<span>${item.name}</span> <span>€${item.price.toFixed(2)}</span>`;
        list.appendChild(li);
    });
    
    document.getElementById("total").innerText = total.toFixed(2);

    // KUPONI FALAS: Nëse totali kalon €20
    if (total >= 20) {
        bonus.innerText = "🎁 Urime! Shporta mbi €20: Keni fituar një kupon falas!";
    } else {
        bonus.innerText = "";
    }
}

function filterCategory(cat) {
    // Aktivo butonin
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    // Filtro produktet
    document.querySelectorAll('.product-card').forEach(p => {
        if (cat === 'all' || p.getAttribute('data-category') === cat) {
            p.style.display = "block";
        } else {
            p.style.display = "none";
        }
    });
}

function checkout() {
    if (cart.length === 0) return alert("Shtoni produkte në shportë!");
    
    let body = "<h4>Produktet:</h4>";
    cart.forEach(i => {
        body += `<p style='font-size:0.9rem'>${i.name} - €${i.price.toFixed(2)}</p>`;
    });
    body += `<hr><h3>Total: €${total.toFixed(2)}</h3>`;
    if(total >= 20) body += `<p style="color:green; font-weight:bold;">+ GIFT VOUCHER 🎉</p>`;

    document.getElementById("receiptBody").innerHTML = body;
    document.getElementById("receiptModal").classList.add("show");
}

function closeReceipt() {
    document.getElementById("receiptModal").classList.remove("show");
    clearCart();
}

function clearCart() {
    cart = []; total = 0; updateUI();
}

function searchProducts() {
    let q = document.getElementById("searchInput").value.toLowerCase();
    document.querySelectorAll('.product-card').forEach(p => {
        let txt = p.querySelector('h3').innerText.toLowerCase();
        p.style.display = txt.includes(q) ? "block" : "none";
    });
}

function toggleTheme() { document.body.classList.toggle("dark"); }