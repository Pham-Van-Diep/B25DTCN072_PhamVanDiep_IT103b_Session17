// 1. DỮ LIỆU GỐC
const products = [
  { id: 1, name: "Bánh Chưng", price: 150000, img: "/img/banhchung.webp" },
  { id: 2, name: "Giò Lụa", price: 180000, img: "/img/giolua.jpg" },
  { id: 3, name: "Cành Đào", price: 500000, img: "/img/canhdao.webp" },
  { id: 4, name: "Mứt Tết", price: 120000, img: "/img/muttet.webp" },
  { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "/img/lixi.webp" },
  { id: 6, name: "Dưa Hấu", price: 60000, img: "/img/duahau.jpg" },
];

let carts = [];

// 2. XỬ LÝ LOCAL STORAGE (QUAN TRỌNG NHẤT)
const saveToStorage = (data) => {
  // Luôn phải stringify trước khi cất vào kho
  localStorage.setItem("cart", JSON.stringify(data));
};

const loadFromStorage = () => {
  const data = localStorage.getItem("cart");
  // Nếu có hàng thì parse về mảng, không thì trả về rỗng
  return data ? JSON.parse(data) : [];
};

// 3. HÀM VẼ GIAO DIỆN
const renderProducts = (data) => {
  const productListElement = document.getElementById("product-list");
  productListElement.innerHTML = data
    .map(
      (product) => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${product.price.toLocaleString()}đ</p>
            <button class="btn-add" onclick="handleAddToCart(${product.id})">Thêm vào giỏ</button>
        </div>
    `,
    )
    .join("");
};

const renderCarts = (data) => {
  const cartListElement = document.getElementById("cart-list");
  const totalPriceElement = document.getElementById("total-price");

  if (data.length === 0) {
    cartListElement.innerHTML = `<li class="empty-msg">Chưa có món nào...</li>`;
    totalPriceElement.innerText = "0đ";
    return;
  }

  cartListElement.innerHTML = data
    .map(
      (item) => `
        <li>
            <span class="cart-item-name">${item.name} (x${item.quantity})</span>
            <div>
                <span class="cart-item-price">${(item.price * item.quantity).toLocaleString()}đ</span>
                <button class="btn-remove" onclick="handleRemoveCart(${item.id})">X</button>
            </div>
        </li>
    `,
    )
    .join("");

  // Tính tổng tiền mỗi lần render
  const total = data.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalPriceElement.innerText = total.toLocaleString() + "đ";
};

// 4. CÁC HÀM SỰ KIỆN
window.handleAddToCart = (productId) => {
  const itemInCart = carts.find((item) => item.id === productId);

  if (itemInCart) {
    itemInCart.quantity += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    carts.push({ ...product, quantity: 1 });
  }

  saveToStorage(carts); // Cập nhật kho sau khi thêm
  renderCarts(carts);
};

window.handleRemoveCart = (id) => {
  if (confirm("Xóa khỏi giỏ hàng?")) {
    carts = carts.filter((item) => item.id !== id);
    saveToStorage(carts); // Cập nhật kho sau khi xóa
    renderCarts(carts);
  }
};

window.handleCheckout = () => {
  if (carts.length > 0) {
    alert("Thanh toán thành công!");
    localStorage.removeItem("cart");
    carts = [];
    renderCarts(carts);
  } else {
    alert("Giỏ hàng trống!");
  }
};

// 5. KHỞI CHẠY (QUAN TRỌNG: LUÔN LOAD STORAGE TRƯỚC)
carts = loadFromStorage();
renderProducts(products);
renderCarts(carts);
