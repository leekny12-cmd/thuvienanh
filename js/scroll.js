// ===== Nút scroll to top =====
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Hiển thị nút khi cuộn xuống 200px
window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

// Khi click nút, cuộn lên đầu
scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});



// ===== MODAL QR MỜI CÀ PHÊ =====
const donateBtn = document.querySelector(".donate-button");
const coffeeModal = document.getElementById("coffeeModal");
const closeBtn = coffeeModal.querySelector(".close");

// Hiển thị modal khi click nút Mời cà phê
donateBtn.addEventListener("click", () => {
  coffeeModal.style.display = "block";
});

// Đóng khi click nút X
closeBtn.addEventListener("click", () => {
  coffeeModal.style.display = "none";
});

// Đóng khi click ra ngoài ảnh
window.addEventListener("click", (e) => {
  if (e.target === coffeeModal) {
    coffeeModal.style.display = "none";
  }
});
