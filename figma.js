document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  const discountEl = document.getElementById("discount");
  const grandTotalEl = document.getElementById("grand-total");
  const applyCouponBtn = document.getElementById("apply-coupon");
  const couponInput = document.getElementById("coupon");
  const clearCartBtn = document.getElementById("clear-cart"); // নতুন ক্লিয়ার বাটন

  let cart = [];
  let totalPrice = 0;
  let discount = 0;
  let discountApplied = false;

  // ======================
  // Clear localStorage on page load
  // ======================
  localStorage.removeItem("cart");
  localStorage.removeItem("totalPrice");
  localStorage.removeItem("discountApplied");

  // ======================
  // Order Now Buttons
  // ======================
  const orderButtons = document.querySelectorAll(".order-btn");

  orderButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const productCard = btn.closest(".product-card");
      const name = productCard.getAttribute("data-name");
      const price = parseFloat(productCard.getAttribute("data-price"));

      // check duplicate
      const exists = cart.find(item => item.name === name);
      if (exists) {
        alert(`${name} already added to cart.`);
        return;
      }

      // add to cart
      cart.push({ name, price });
      totalPrice += price;
      discountApplied = false; 
      couponInput.value = "";

      renderCart();
      updateTotals();
    });
  });

  // ======================
  // Render Cart
  // ======================
  function renderCart() {
    cartItemsContainer.innerHTML = "";
    cart.forEach((item, index) => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.textContent = `${index + 1}. ${item.name} - ${item.price.toFixed(2)} TK`;
      cartItemsContainer.appendChild(div);
    });
  }

  // ======================
  // Update Totals
  // ======================
  function updateTotals() {
    discount = discountApplied ? totalPrice * 0.2 : 0;
    const grandTotal = totalPrice - discount;

    totalPriceEl.textContent = `${totalPrice.toFixed(2)} TK`;
    discountEl.textContent = `${discount.toFixed(2)} TK`;
    grandTotalEl.textContent = `${grandTotal.toFixed(2)} TK`;
  }

  // ======================
  // Coupon Apply
  // ======================
  applyCouponBtn.addEventListener("click", () => {
    const code = couponInput.value.trim();
    if (code === "SELL200") {
      if (totalPrice >= 200) {
        discountApplied = true;
        updateTotals();
        alert("Promo code applied! 20% discount received.");
      } else {
        alert("Minimum purchase of 200 TK required to apply this promo code.");
      }
    } else {
      alert("Invalid promo code.");
    }
  });

  // ======================
  // Clear Cart Button
  // ======================
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart = [];
      totalPrice = 0;
      discountApplied = false;
      couponInput.value = "";
      renderCart();
      updateTotals();
    });
  }
});
