// ===================== CẤU HÌNH MẶC ĐỊNH =====================
let pageSize = 49; // số item mỗi trang
let currentPage = 1;
let currentTab = "nam";

// ===================== LIÊN KẾT ELEMENT =====================
const pageSizeTabsTop = document.getElementById("page-size-tabs-top");
const pageSizeTabs = document.getElementById("page-size-tabs");
const paginationTop = document.getElementById("pagination-top");
const paginationBottom = document.getElementById("pagination-bottom");
const tabs = document.getElementById("tabs");
// const content = document.getElementById("content");

// ===================== RENDER PHÂN TRANG =====================
function renderWithPagination() {
    const items = data[currentTab];
    const totalPages = pageSize === "all" ? 1 : Math.ceil(items.length / pageSize);

    // Nếu chọn “Tất cả”
    if (pageSize === "all") {
        render(currentTab, items);
        renderPaginationButtons(totalPages);
        return;
    }

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    render(currentTab, items.slice(start, end));
    renderPaginationButtons(totalPages);
}

// ===================== HÀM TẠO NÚT PHÂN TRANG =====================
function renderPaginationButtons(totalPages) {
    [paginationTop, paginationBottom].forEach(pagination => {
        pagination.innerHTML = "";

        // Tạo danh sách nút trang rút gọn kiểu Shopee
        const maxVisible = 5;
        let pages = [];

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            if (currentPage <= 3) {
                pages = [1, 2, 3, 4, 5, "...", totalPages];
            } else if (currentPage >= totalPages - 2) {
                pages = [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
            } else {
                pages = [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
            }
        }

        // Nút số trang
        pages.forEach(p => {
            if (p === "...") {
                const span = document.createElement("span");
                span.textContent = "...";
                pagination.appendChild(span);
            } else {
                const btn = document.createElement("button");
                btn.textContent = p;
                if (p === currentPage) btn.classList.add("active");
                btn.onclick = () => {
                    currentPage = p;
                    renderWithPagination();
                    scrollToTop();
                };
                pagination.appendChild(btn);
            }
        });

        // Nút PREV <
        if (currentPage > 1) {
            const prevBtn = document.createElement("button");
            prevBtn.textContent = "<";
            prevBtn.onclick = () => {
                currentPage--;
                renderWithPagination();
                scrollToTop();
            };
            pagination.appendChild(prevBtn);
        }

        // Nút NEXT >
        if (currentPage < totalPages) {
            const nextBtn = document.createElement("button");
            nextBtn.textContent = ">";
            nextBtn.onclick = () => {
                currentPage++;
                renderWithPagination();
                scrollToTop();
            };
            pagination.appendChild(nextBtn);
        }
    });
}

// ===================== SCROLL TO TOP =====================
function scrollToTop() {
    window.scrollTo({
        top: tabs.offsetTop,
        behavior: "smooth"
    });
}

// ===================== XỬ LÝ CHỌN SỐ LƯỢNG HIỂN THỊ =====================
pageSizeTabsTop.addEventListener("click", e => {
    if (e.target.dataset.size) {
        document.querySelectorAll('#page-size-tabs-top button').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        pageSize = e.target.dataset.size === "all" ? "all" : parseInt(e.target.dataset.size);
        currentPage = 1;
        renderWithPagination();
        scrollToTop();
    }
});

pageSizeTabs.addEventListener("click", e => {
    if (e.target.dataset.size) {
        document.querySelectorAll('#page-size-tabs button').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        pageSize = e.target.dataset.size === "all" ? "all" : parseInt(e.target.dataset.size);
        currentPage = 1;
        renderWithPagination();
        scrollToTop();
    }
});

// ===================== GHI ĐÈ HÀM RENDER GỐC =====================
const originalRender = render;
render = (tab, itemsOverride = null) => {
    currentTab = tab;
    const items = itemsOverride || data[tab];
    content.innerHTML = items.map(item => `
        <div class="card">
            <img src="${item.img}" alt="">
            <button onclick="copyPrompt(\`${item.prompt}\`)">Sao chép prompt</button>
        </div>
    `).join('');
};

// ===================== ĐỔI TAB =====================
tabs.addEventListener('click', e => {
    if (e.target.dataset.tab) {
        currentTab = e.target.dataset.tab;
        currentPage = 1;
        renderWithPagination();
        scrollToTop();
    }
});

// ===================== NÚT QUAY LẠI TRÊN & DƯỚI =====================
document.getElementById("btn-reset-top").onclick = () => {
    currentPage = 1;
    pageSize = 49;
    renderWithPagination();
    scrollToTop();
};

document.getElementById("btn-reset").onclick = () => {
    currentPage = 1;
    pageSize = 49;
    renderWithPagination();
    scrollToTop();
};

// ===================== KHỞI CHẠY =====================
renderWithPagination();
