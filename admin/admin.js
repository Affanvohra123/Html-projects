/* admin-new-logic.js */

document.addEventListener('DOMContentLoaded', () => {
    checkAdminAccess();
    refreshAdminUI();

    // Add Event Listeners
    const pForm = document.getElementById('product-form-new');
    if (pForm) {
        pForm.addEventListener('submit', handleProductSubmit);
    }

    const pFile = document.getElementById('p-file');
    if (pFile) {
        pFile.addEventListener('change', handleFilePreview);
    }
});

function checkAdminAccess() {
    const adminData = localStorage.getItem('currentAdmin');
    if (!adminData) {
        console.warn("No admin session found. Redirecting to login...");
        window.location.href = 'login.html';
        return;
    }
    try {
        const admin = JSON.parse(adminData);
        if (admin.role !== 'admin') {
            window.location.href = 'login.html';
            return;
        }
        // Update Profile UI
        const nameEl = document.getElementById('admin-name');
        const displayEl = document.getElementById('user-display-name');
        const avatarEl = document.getElementById('avatar-circle');

        if (nameEl) nameEl.innerText = admin.name;
        if (displayEl) displayEl.innerText = admin.name;
        if (avatarEl) avatarEl.innerText = admin.name.charAt(0).toUpperCase();
    } catch (e) {
        localStorage.removeItem('currentAdmin');
        window.location.href = 'login.html';
    }
}

function refreshAdminUI() {
    updateStatsGrid();
    renderProductsTab();
    renderOrdersTab();
    renderMessagesTab();
    renderRecentOrders();
}

function updateStatsGrid() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const messages = JSON.parse(localStorage.getItem('messages')) || [];

    const revenue = orders.reduce((total, order) => total + Number(order.price || 0), 0);

    const salesEl = document.getElementById('stat-sales');
    const ordersEl = document.getElementById('stat-orders');
    const productsEl = document.getElementById('stat-products');
    const messagesEl = document.getElementById('stat-messages');

    if (salesEl) salesEl.innerText = `$${revenue.toLocaleString()}`;
    if (ordersEl) ordersEl.innerText = orders.length;
    if (productsEl) productsEl.innerText = products.length;
    if (messagesEl) messagesEl.innerText = messages.length;
}

function switchView(viewId) {
    const sections = document.querySelectorAll('.view-section');
    const links = document.querySelectorAll('.nav-link');
    const titleEl = document.getElementById('view-title');

    sections.forEach(s => s.classList.remove('active'));
    links.forEach(l => l.classList.remove('active'));

    const target = document.getElementById(`section-${viewId}`);
    const nav = document.getElementById(`nav-${viewId}`);

    if (target) target.classList.add('active');
    if (nav) nav.classList.add('active');

    if (titleEl) {
        const titleMap = {
            'dashboard': 'Dashboard Overview',
            'products': 'Product Catalog',
            'orders': 'Sales & Management',
            'messages': 'Support Center'
        };
        titleEl.innerText = titleMap[viewId] || 'Admin Panel';
    }

    // Close sidebar on mobile
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }

    refreshAdminUI();
}

// --- Product Logic ---

function renderProductsTab() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const tbody = document.getElementById('products-table-body');
    if (!tbody) return;

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:3rem; color:#94a3b8;">Inventory is currently empty.</td></tr>';
        return;
    }

    tbody.innerHTML = products.map(p => `
        <tr>
            <td>
                <img 
                    src="${p.image}" 
                    class="p-img" 
                    referrerpolicy="no-referrer"
                    crossorigin="anonymous"
                    onerror="this.onerror=null; this.src='https://placehold.co/100x100/1a1a1a/D4AF27?text=Asset';"
                >
            </td>
            <td>
                <div style="font-weight:700; color:#1e293b;">${p.name}</div>
                <div style="font-size:0.8rem; color:#64748b;">ID: #${p.id}</div>
            </td>
            <td><span class="badge badge-info">${p.category}</span></td>
            <td style="font-weight:700; color:var(--darker);">$${p.price}</td>
            <td>
                <button class="btn-action btn-edit" onclick="openModal(${p.id})">Edit</button>
                <button class="btn-action btn-delete" onclick="removeItem(${p.id})">Remove</button>
            </td>
        </tr>
    `).join('');
}

function handleFilePreview(e) {
    const file = e.target.files[0];
    const imgTag = document.getElementById('p-img-tag');
    const placeholder = document.getElementById('p-placeholder');
    const base64Input = document.getElementById('p-base64');

    if (file) {
        const reader = new FileReader();
        reader.onload = function (re) {
            const result = re.target.result;
            base64Input.value = result;
            imgTag.src = result;
            imgTag.style.display = 'block';
            placeholder.style.display = 'none';
        }
        reader.readAsDataURL(file);
    }
}

function openModal(id = null) {
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('product-form-new');
    const imgTag = document.getElementById('p-img-tag');
    const placeholder = document.getElementById('p-placeholder');

    form.reset();
    imgTag.style.display = 'none';
    placeholder.style.display = 'block';
    document.getElementById('p-base64').value = "";
    document.getElementById('p-id').value = "";

    if (id) {
        title.innerText = "Refine Product Details";
        const products = JSON.parse(localStorage.getItem('products')) || [];
        const p = products.find(prod => prod.id == id);
        if (p) {
            document.getElementById('p-id').value = p.id;
            document.getElementById('p-name').value = p.name;
            document.getElementById('p-category').value = p.category;
            document.getElementById('p-price').value = p.price;
            document.getElementById('p-base64').value = p.image;
            imgTag.src = p.image;
            imgTag.style.display = 'block';
            placeholder.style.display = 'none';
        }
    } else {
        title.innerText = "Onboard New Product";
    }

    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function handleProductSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('p-id').value;
    const name = document.getElementById('p-name').value;
    const category = document.getElementById('p-category').value;
    const price = document.getElementById('p-price').value;
    const image = document.getElementById('p-base64').value;

    if (!image) { alert("Please upload a premium image asset."); return; }

    let products = JSON.parse(localStorage.getItem('products')) || [];

    if (id) {
        products = products.map(p => p.id == id ? { ...p, name, category, price: Number(price), image } : p);
    } else {
        const nid = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: nid, name, category, price: Number(price), image });
    }

    localStorage.setItem('products', JSON.stringify(products));
    closeModal();
    refreshAdminUI();
}

function removeItem(id) {
    if (confirm("Permanently discard this item from catalog?")) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(p => p.id != id);
        localStorage.setItem('products', JSON.stringify(products));
        refreshAdminUI();
    }
}

// --- Order Logic ---

function renderOrdersTab() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const tbody = document.getElementById('orders-table-body');
    if (!tbody) return;

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:3rem; color:#94a3b8;">No transaction logs found.</td></tr>';
        return;
    }

    tbody.innerHTML = orders.map(o => `
        <tr>
            <td><strong style="color:var(--primary); font-size:0.8rem;">${o.id}</strong></td>
            <td>
                <div style="font-weight:600;">${o.customerName}</div>
                <div style="font-size:0.75rem; color:#64748b;">${o.customerEmail}</div>
            </td>
            <td><div style="max-width:180px; font-size:0.85rem; color:#475569;">${o.customerLocation || 'Remote Hub'}</div></td>
            <td><strong style="color:var(--darker);">$${o.price}</strong></td>
            <td><span class="badge badge-success">Completed</span></td>
            <td><div style="font-size:0.8rem; color:#64748b;">${o.date}</div></td>
            <td><button class="btn-action btn-delete" onclick="discardOrder('${o.id}')">Delete</button></td>
        </tr>
    `).join('');
}

function renderRecentOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const tbody = document.getElementById('recent-orders-body');
    if (!tbody) return;

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:2rem; color:#94a3b8;">Steady growth expected... No orders yet.</td></tr>';
        return;
    }

    const recent = [...orders].reverse().slice(0, 5);
    tbody.innerHTML = recent.map(o => `
        <tr>
            <td><strong style="font-size:0.8rem;">${o.id}</strong></td>
            <td>${o.customerName}</td>
            <td>${o.productName}</td>
            <td><strong>$${o.price}</strong></td>
            <td><span class="badge badge-success">Success</span></td>
        </tr>
    `).join('');
}

function discardOrder(id) {
    if (confirm("Discard this transaction record?")) {
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders = orders.filter(o => o.id !== id);
        localStorage.setItem('orders', JSON.stringify(orders));
        refreshAdminUI();
    }
}

// --- Message Logic ---

function renderMessagesTab() {
    const messages = JSON.parse(localStorage.getItem('messages')) || [];
    const tbody = document.getElementById('messages-table-body');
    if (!tbody) return;

    if (messages.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:3rem; color:#94a3b8;">No support requests at the moment.</td></tr>';
        return;
    }

    tbody.innerHTML = messages.map(m => `
        <tr>
            <td><strong style="color:#334155;">${m.name}</strong></td>
            <td><span style="font-size:0.85rem; color:var(--primary);">${m.email}</span></td>
            <td><div style="max-width:300px; white-space:normal; font-size:0.9rem; color:#475569;">${m.message}</div></td>
            <td><div style="font-size:0.75rem; color:#94a3b8;">${m.date}</div></td>
            <td><button class="btn-action btn-delete" onclick="discardMsg('${m.id}')">Dismiss</button></td>
        </tr>
    `).join('');
}

function discardMsg(id) {
    if (confirm("Dismiss this inquiry?")) {
        let messages = JSON.parse(localStorage.getItem('messages')) || [];
        messages = messages.filter(m => m.id !== id);
        localStorage.setItem('messages', JSON.stringify(messages));
        refreshAdminUI();
    }
}

// --- General Utils ---

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('active');
}

function handleLogout() {
    localStorage.removeItem('currentAdmin');
    window.location.href = 'login.html';
}

// Export functions to window
window.switchView = switchView;
window.toggleSidebar = toggleSidebar;
window.handleLogout = handleLogout;
window.openModal = openModal;
window.closeModal = closeModal;
window.removeItem = removeItem;
window.discardOrder = discardOrder;
window.discardMsg = discardMsg;
