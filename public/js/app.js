const apiBase = "/api";
let salesChart;

// Navigation
function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    document.querySelectorAll(".sidebar a").forEach(a => a.classList.remove("active"));
    event.target.classList.add("active");
    document.getElementById("pageTitle").innerText = id.charAt(0).toUpperCase() + id.slice(1);
    if (id === "dashboard") loadDashboard();
    if (id === "users") loadUsers();
    if (id === "menu") loadMenu();
    if (id === "orders") loadOrders();
    if (id === "sales") loadSales();
}

// Dashboard
async function loadDashboard() {
    const [users, menu, orders, salesSummary] = await Promise.all([
        fetch(`${apiBase}/users`).then(r => r.json()),
        fetch(`${apiBase}/menu`).then(r => r.json()),
        fetch(`${apiBase}/orders`).then(r => r.json()),
        fetch(`${apiBase}/sales/summary`).then(r => r.json())
    ]);

    document.getElementById("cardUsers").innerText = `Users: ${users.length}`;
    document.getElementById("cardMenu").innerText = `Menu Items: ${menu.length}`;
    document.getElementById("cardOrders").innerText = `Orders: ${orders.length}`;
    document.getElementById("cardSales").innerText = `Total Sales: ₱${salesSummary.totalAmount.toLocaleString()}`;

    // Chart
    const salesData = await fetch(`${apiBase}/sales`).then(r => r.json());
    const chartCtx = document.getElementById("salesChart");
    const data = salesData.slice(-7).map(s => ({
        x: new Date(s.date).toLocaleDateString(),
        y: s.amount
    }));

    if (salesChart) salesChart.destroy();
    salesChart = new Chart(chartCtx, {
        type: "bar",
        data: {
            labels: data.map(d => d.x),
            datasets: [
                {
                    label: "Sales (₱)",
                    data: data.map(d => d.y),
                    backgroundColor: "#3b82f6"
                }
            ]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });
}

// Users
async function loadUsers() {
    const res = await fetch(`${apiBase}/users`);
    const users = await res.json();
    document.querySelector("#usersTable tbody").innerHTML = users
        .map(u => `<tr><td>${u.name}</td><td>${u.email}</td><td>${u.role}</td></tr>`)
        .join("");
}

document.querySelector("#userForm").addEventListener("submit", async e => {
    e.preventDefault();
    const body = {
        name: userName.value,
        email: userEmail.value,
        password: userPassword.value,
        role: userRole.value
    };
    await fetch(`${apiBase}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });
    e.target.reset();
    loadUsers();
});

// Menu
async function loadMenu() {
    const res = await fetch(`${apiBase}/menu`);
    const menu = await res.json();
    document.querySelector("#menuTable tbody").innerHTML = menu
        .map(m => `<tr><td>${m.name}</td><td>${m.category}</td><td>₱${m.price}</td><td>${m.status}</td></tr>`)
        .join("");
}

document.querySelector("#menuForm").addEventListener("submit", async e => {
    e.preventDefault();
    const body = {
        name: menuName.value,
        price: Number(menuPrice.value),
        category: menuCategory.value,
        status: menuStatus.value
    };
    await fetch(`${apiBase}/menu`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });
    e.target.reset();
    loadMenu();
});

// Orders
async function loadOrders() {
    const res = await fetch(`${apiBase}/orders`);
    const orders = await res.json();
    document.querySelector("#ordersTable tbody").innerHTML = orders
        .map(o => `<tr><td>${o._id}</td><td>${o.customer?.name || "Guest"}</td><td>₱${o.total}</td><td>${o.status}</td></tr>`)
        .join("");
}

// Sales
async function loadSales() {
    const [summary, sales] = await Promise.all([
        fetch(`${apiBase}/sales/summary`).then(r => r.json()),
        fetch(`${apiBase}/sales`).then(r => r.json())
    ]);
    document.getElementById("salesSummary").innerHTML = `
    <p><strong>Total Sales:</strong> ₱${summary.totalAmount}</p>
    <p><strong>Transactions:</strong> ${summary.count}</p>
  `;
    document.querySelector("#salesTable tbody").innerHTML = sales
        .map(s => `<tr><td>${new Date(s.date).toLocaleDateString()}</td><td>₱${s.amount}</td></tr>`)
        .join("");
}

// Reports
document.querySelector("#reportForm").addEventListener("submit", async e => {
    e.preventDefault();
    const from = reportFrom.value;
    const to = reportTo.value;
    const quota = reportQuota.value;
    const res = await fetch(`${apiBase}/sales/report?from=${from}&to=${to}&quota=${quota}`);
    const data = await res.json();
    document.getElementById("reportOutput").innerHTML = `
    <div class='summary'>
      <p><strong>Total Sales:</strong> ₱${data.totalSales}</p>
      <p><strong>Quota:</strong> ₱${data.quota} — ${data.metQuota ? "Met ✅" : "Not Met ❌"}</p>
      <p><strong>Profit:</strong> ₱${data.profit.toFixed(2)}</p>
    </div>
  `;
});

loadDashboard();
