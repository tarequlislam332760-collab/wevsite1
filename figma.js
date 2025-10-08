// document.addEventListener("DOMContentLoaded", () => {
//   const cartItemsContainer = document.getElementById("cart-items");
//   const totalPriceEl = document.getElementById("total-price");
//   const discountEl = document.getElementById("discount");
//   const grandTotalEl = document.getElementById("grand-total");
//   const applyCouponBtn = document.getElementById("apply-coupon");
//   const couponInput = document.getElementById("coupon");

//   let cart = [];
//   let totalPrice = 0;
//   let discount = 0;
//   let discountApplied = false;

//   // সব Order Now বাটন সিলেক্ট করুন
//   const orderButtons = document.querySelectorAll(".order-btn");

//   orderButtons.forEach(btn => {
//     btn.addEventListener("click", () => {
//       const productCard = btn.closest(".product-card");
//       const name = productCard.getAttribute("data-name");
//       const price = parseFloat(productCard.getAttribute("data-price"));

//       // কার্টে একই প্রোডাক্ট থাকলে ডুপ্লিকেট এড়ানোর জন্য চেক
//       const exists = cart.find(item => item.name === name);
//       if (exists) {
//         alert(`${name} already added to cart.`);
//         return;
//       }

//       // কার্টে যোগ করুন
//       cart.push({ name, price });
//       totalPrice += price;
//       discountApplied = false; // নতুন প্রোডাক্ট এড করলে ডিসকাউন্ট রিসেট হবে
//       couponInput.value = "";

//       renderCart();
//       updateTotals();
//     });
//   });

//   // কার্টে প্রোডাক্ট লিস্ট দেখানো
//   function renderCart() {
//     cartItemsContainer.innerHTML = ""; // ক্লিয়ার করুন আগের আইটেম
//     cart.forEach((item, index) => {
//       const div = document.createElement("div");
//       div.classList.add("cart-item");
//       div.textContent = `${index + 1}. ${item.name} - ${item.price.toFixed(2)} TK`;
//       cartItemsContainer.appendChild(div);
//     });
//   }

//   // মোট টোটাল আপডেট করা
//   function updateTotals() {
//     discount = discountApplied ? totalPrice * 0.2 : 0;
//     const grandTotal = totalPrice - discount;

//     totalPriceEl.textContent = `${totalPrice.toFixed(2)} TK`;
//     discountEl.textContent = `${discount.toFixed(2)} TK`;
//     grandTotalEl.textContent = `${grandTotal.toFixed(2)} TK`;
//   }

//   // কুপন প্রয়োগ
//   applyCouponBtn.addEventListener("click", () => {
//     const code = couponInput.value.trim();
//     if (code === "SELL200") {
//       if (totalPrice >= 200) {
//         discountApplied = true;
//         updateTotals();
//         alert("Promo code applied! 20% discount received.");
//       } else {
//         alert("Minimum purchase of 200 TK required to apply this promo code.");
//       }
//     } else {
//       alert("Invalid promo code.");
//     }
//   });
// });





document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  const discountEl = document.getElementById("discount");
  const grandTotalEl = document.getElementById("grand-total");
  const applyCouponBtn = document.getElementById("apply-coupon");
  const couponInput = document.getElementById("coupon");

  let cart = [];
  let totalPrice = 0;
  let discount = 0;
  let discountApplied = false;

  // ======================
  // LocalStorage Functions
  // ======================
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("totalPrice", totalPrice);
    localStorage.setItem("discountApplied", discountApplied);
  }

  function loadCart() {
    const savedCart = localStorage.getItem("cart");
    const savedPrice = localStorage.getItem("totalPrice");
    const savedDiscountApplied = localStorage.getItem("discountApplied");

    if (savedCart) {
      cart = JSON.parse(savedCart);
      totalPrice = parseFloat(savedPrice);
      discountApplied = savedDiscountApplied === "true";
      renderCart();
      updateTotals();
    }
  }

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
      saveCart(); // save to localStorage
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

    saveCart(); // প্রতিবার টোটাল আপডেট হলে সেভ হবে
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
  // Load Saved Cart on Start
  // ======================
  loadCart();
});
