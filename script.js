// ===== Elementlarni topamiz =====
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartClose = document.getElementById("cartClose");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const orderForm = document.getElementById("orderForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const formMsg = document.getElementById("formMsg");

// Savat: har bir mahsulot { nomi, narxi, soni } ko'rinishida saqlanadi
let cart = [];

// 690000 -> "690 000" (mingliklarni ajratamiz)
function formatPrice(son) {
  return son.toLocaleString("ru-RU").replace(/\u00A0/g, " ");
}

// Qisqa bildirishnoma chiqaradi
let toastTimer = null;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Savatni ekranga chizamiz
function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    const li = document.createElement("li");
    li.className = "cart-empty";
    li.textContent = "Savat hozircha bo'sh. Kolleksiyadan model tanlang 🙂";
    cartList.append(li);
  } else {
    cart.forEach((item, index) => {
      const li = document.createElement("li");

      const info = document.createElement("span");
      info.textContent = `${item.name} × ${item.qty}`;

      const right = document.createElement("span");

      const price = document.createElement("strong");
      price.textContent = formatPrice(item.price * item.qty) + " so'm";

      const rm = document.createElement("button");
      rm.className = "rm";
      rm.type = "button";
      rm.textContent = "✕";
      rm.setAttribute("aria-label", "O'chirish");
      rm.addEventListener("click", () => {
        cart.splice(index, 1);
        renderCart();
      });

      right.append(price, rm);
      li.append(info, right);
      cartList.append(li);
    });
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = formatPrice(total) + " so'm";
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

// "Savatga" tugmalari
document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product");
    const name = card.dataset.name;
    const price = Number(card.dataset.price);

    const found = cart.find((item) => item.name === name);
    if (found) {
      found.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    renderCart();
    showToast(`${name} savatga qo'shildi ✓`);
  });
});

// Savatni ochish / yopish
function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);

// Savatdan buyurtmaga o'tish
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Avval mahsulot tanlang 🙂");
    return;
  }
  closeCart();
  document.getElementById("buyurtma").scrollIntoView({ behavior: "smooth" });
  nameInput.focus({ preventScroll: true });
  showToast("Formani to'ldiring — qolganini biz qilamiz");
});

// Telefon menyusi (kichik ekranda)
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Buyurtma formasini tekshirish
orderForm.addEventListener("submit", (event) => {
  event.preventDefault(); // sahifa yangilanmasin

  const name = nameInput.value.trim();
  const digits = phoneInput.value.replace(/\D/g, "");

  nameInput.classList.remove("bad");
  phoneInput.classList.remove("bad");
  formMsg.className = "form-msg";

  if (name.length < 2) {
    nameInput.classList.add("bad");
    formMsg.textContent = "Iltimos, ismingizni yozing (kamida 2 harf).";
    formMsg.classList.add("err");
    nameInput.focus();
    return;
  }

  if (digits.length < 9) {
    phoneInput.classList.add("bad");
    formMsg.textContent = "Telefon raqam to'liq emas. Masalan: +998 90 123 45 67";
    formMsg.classList.add("err");
    phoneInput.focus();
    return;
  }

  const size = document.getElementById("size").value;
  formMsg.textContent = `Rahmat, ${name}! Buyurtma qabul qilindi (o'lcham ${size}). Operator tez orada qo'ng'iroq qiladi.`;
  formMsg.classList.add("ok");

  orderForm.reset();
  cart = [];
  renderCart();
  showToast("Buyurtma yuborildi ✓");
});

// Sahifa ochilganda savat bo'sh holatda ko'rsatiladi
renderCart();
