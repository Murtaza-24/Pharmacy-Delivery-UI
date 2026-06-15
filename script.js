document.addEventListener('DOMContentLoaded', () => {

    // --- Database ---
    const PRODUCTS = [
        { id: 1, name: "Paracetamol 500mg Tablets", brand: "PharmaCare", category: "Pain Relief", weight: "20 Tablets", price: 4.99, discount: 0, rx: false, stock: true, img: "https://i.brecorder.com/primary/2022/06/62bb354a61306.jpg?q=80&w=400&auto=format&fit=crop" },
        { id: 2, name: "Ibuprofen 400mg Caps", brand: "HealthGen", category: "Pain Relief", weight: "16 Capsules", price: 6.50, discount: 15, rx: false, stock: true, img: "https://cdn.who.int/media/images/default-source/topics/medicines-medical-devices-and-medical-care/medicines/medicines-in-kasur.tmb-1920v.jpg?sfvrsn=5d6340d6_7?q=80&w=400&auto=format&fit=crop" },
        { id: 3, name: "Vitamin C 1000mg Effervescent", brand: "VitaBoost", category: "Vitamins", weight: "20 Tabs", price: 12.99, discount: 0, rx: false, stock: true, img: "https://www.sciencepharma.com/wp-content/uploads/2024/09/forms_drugs_baner_rf-scaled.jpg?q=80&w=400&auto=format&fit=crop" },
        { id: 4, name: "Omega 3 Fish Oil 1000mg", brand: "PureNaturals", category: "Heart Health", weight: "60 Softgels", price: 18.50, discount: 10, rx: false, stock: true, img: "https://images.aeonmedia.co/images/afef287f-dd6f-4a6a-b8a6-4f0a09330657/sized-kendal-l4ikccachoc-unsplash.jpg?width=1080&quality=75&format=auto?q=80&w=400&auto=format&fit=crop" },
        { id: 5, name: "Amoxicillin 250mg Antibiotic", brand: "PharmaCare", category: "Pain Relief", weight: "21 Capsules", price: 15.00, discount: 0, rx: true, stock: true, img: "https://www.bharatmedicalhall.com/blog/wp-content/uploads/2025/05/What-is-Generic-Medicine-Store.jpg?q=80&w=400&auto=format&fit=crop" },
        { id: 6, name: "Gentle Baby Lotion", brand: "SoftCare", category: "Baby Care", weight: "400ml", price: 9.99, discount: 0, rx: false, stock: true, img: "https://medshadow.org/wp-content/uploads/2025/09/medicine-836x547-1.jpeg?q=80&w=400&auto=format&fit=crop" },
        { id: 7, name: "Diaper Rash Cream", brand: "SoftCare", category: "Baby Care", weight: "100g", price: 7.50, discount: 5, rx: false, stock: false, img: "https://img.chilango.com/cdn-cgi/image/width=1200,quality=75,format=auto,onerror=redirect/2025/07/medicamentos_shutterstock.jpg?q=80&w=400&auto=format&fit=crop" },
        { id: 8, name: "Metformin 500mg Tablets", brand: "HealthGen", category: "Pain Relief", weight: "14 Tablets", price: 11.20, discount: 0, rx: true, stock: true, img: "https://www.ravimiamet.ee/sites/default/files/styles/media_full/public/2025-02/iStock-2086119116.jpg?itok=2RBa2K2R?q=80&w=400&auto=format&fit=crop" },
        { id: 9, name: "Hydrating Facial Cleanser", brand: "DermaGlow", category: "Skincare", weight: "236ml", price: 14.99, discount: 20, rx: false, stock: true, img: "https://impactcare.co.in/wp-content/uploads/2024/10/What-is-Medicine-to-Medicine.webp?q=80&w=400&auto=format&fit=crop" },
        { id: 10, name: "Vitamin D3 + K2 Complex", brand: "VitaBoost", category: "Vitamins", weight: "90 Caps", price: 22.00, discount: 0, rx: false, stock: true, img: "https://www.sigmasoftgel.in/wp-content/uploads/2024/07/Top-10-Third-Party-Manufacturing-Companies-in-Gujarat.jpeg?q=80&w=400&auto=format&fit=crop" },
        { id: 11, name: "Blood Glucose Test Strips", brand: "AccuCheck", category: "Diabetes", weight: "50 Strips", price: 24.50, discount: 0, rx: false, stock: true, img: "https://i.brecorder.com/primary/2022/02/61fc601e941f5.jpg?q=80&w=400&auto=format&fit=crop" },
        { id: 12, name: "Insulin Syringes 1ml", brand: "MediSafe", category: "Diabetes", weight: "100 Pack", price: 18.99, discount: 10, rx: true, stock: true, img: "https://www.thenews.pk/assets/uploads/akhbar/2026-03-12/1404075_3061704_A_akhbar.jpg?q=80&w=400&auto=format&fit=crop" },
        { id: 13, name: "CoQ10 100mg Supplements", brand: "HeartStrong", category: "Heart Health", weight: "60 Caps", price: 29.99, discount: 0, rx: false, stock: true, img: "https://devrajhospital.co.in/wp-content/uploads/2023/03/Headerc40fe0a8b59b46d59f7b5031812d487c_DHeaderce90aa83f65f4848b985939687d614d2_Pharmaceutical-Sciences-and-Technology.jpg?q=80&w=400&auto=format&fit=crop" },
        { id: 14, name: "Aspirin Protect 100mg", brand: "HeartStrong", category: "Heart Health", weight: "30 Tablets", price: 5.50, discount: 0, rx: false, stock: true, img: "https://devrajhospital.co.in/wp-content/uploads/2023/03/medicine_d82d8df8-648d-11e9-9706-c5428a3382f6.jpeg?q=80&w=400&auto=format&fit=crop" },
        { id: 15, name: "SPF 50 Sunscreen Lotion", brand: "DermaGlow", category: "Skincare", weight: "150ml", price: 19.99, discount: 15, rx: false, stock: true, img: "https://www.britishcosmetics.com/cdn/shop/files/WhatsApp-Image-2024-10-14-at-08.34.37.jpg?v=1741499240?q=80&w=400&auto=format&fit=crop" },
        { id: 16, name: "Baby Tear-Free Shampoo", brand: "SoftCare", category: "Baby Care", weight: "300ml", price: 8.99, discount: 0, rx: false, stock: true, img: "https://static.beautytocare.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//j/o/johnson-s-baby-bedtime-shampoo-500ml_1.jpg?q=80&w=400&auto=format&fit=crop" }
    ];

    const FREE_DELIVERY_THRESHOLD = 30.00;
    const DELIVERY_FEE = 5.00;

    // --- State ---
    let cart = [];
    let currentFilter = 'All';
    let currentSearch = '';
    let pendingRxItem = null;

    // --- DOM Elements ---
    const productGrid = document.getElementById('productGrid');
    const noProducts = document.getElementById('noProducts');
    const catChips = document.querySelectorAll('.chip');
    const searchInput = document.getElementById('mainSearch');
    
    // Cart
    const cartToggle = document.getElementById('cartToggle');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const cartBadge = document.getElementById('cartBadge');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const cartDeliveryEl = document.getElementById('cartDelivery');
    const cartTotalEl = document.getElementById('cartTotal');
    const deliveryMsg = document.getElementById('deliveryMsg');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Rx Modal
    const rxModalOverlay = document.getElementById('rxModalOverlay');
    const rxItemName = document.getElementById('rxItemName');
    const rxInput = document.getElementById('rxInput');
    const rxPreview = document.getElementById('rxPreview');
    const uploadPrompt = document.getElementById('uploadPrompt');
    const uploadArea = document.getElementById('uploadArea');
    const submitRxBtn = document.getElementById('submitRxBtn');
    const cancelRxBtn = document.getElementById('cancelRxBtn');
    const closeRxModal = document.getElementById('closeRxModal');

    // Views
    const views = document.querySelectorAll('.view');
    
    // Checkout
    const checkoutForm = document.getElementById('checkoutForm');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const slotCards = document.querySelectorAll('#slotGrid .selectable-card');
    const selectedSlotInput = document.getElementById('selectedSlot');
    const paymentCards = document.querySelectorAll('#paymentGrid .selectable-card');
    const selectedPaymentInput = document.getElementById('selectedPayment');

    // --- Formatting ---
    const formatPrice = (num) => `$${num.toFixed(2)}`;

    // --- Rendering Products ---
    const renderProducts = () => {
        productGrid.innerHTML = '';
        
        const filtered = PRODUCTS.filter(p => {
            const matchCat = currentFilter === 'All' || p.category === currentFilter;
            const matchSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase()) || 
                                p.brand.toLowerCase().includes(currentSearch.toLowerCase());
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            noProducts.classList.remove('hidden');
        } else {
            noProducts.classList.add('hidden');
            
            filtered.forEach(p => {
                // Calc discounted price
                const finalPrice = p.discount > 0 ? p.price * (1 - p.discount/100) : p.price;
                
                let badgesHtml = '';
                if (p.discount > 0) badgesHtml += `<span class="p-badge badge-discount">${p.discount}% OFF</span>`;
                if (p.rx) badgesHtml += `<span class="p-badge badge-rx">Rx Required</span>`;

                const stockHtml = p.stock 
                    ? `<div class="p-stock stock-in">In Stock</div>` 
                    : `<div class="p-stock stock-out">Out of Stock</div>`;

                const btnHtml = !p.stock 
                    ? `<button class="btn btn-outline btn-block" disabled>Out of Stock</button>`
                    : (p.rx 
                        ? `<button class="btn btn-outline btn-block" style="border-color:var(--emerald-600); color:var(--emerald-600);" onclick="app.initRxUpload(${p.id})">Upload Prescription</button>`
                        : `<button class="btn btn-primary btn-block" onclick="app.addToCart(${p.id})">Add to Cart</button>`);

                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="p-badges">${badgesHtml}</div>
                    <div class="p-image"><img src="${p.img}" alt="${p.name}"></div>
                    <div class="p-brand">${p.brand}</div>
                    <div class="p-name">${p.name}</div>
                    <div class="p-weight">${p.weight}</div>
                    ${stockHtml}
                    <div class="p-footer">
                        <div class="p-price-area">
                            ${p.discount > 0 ? `<span class="p-original">${formatPrice(p.price)}</span>` : ''}
                            <span class="p-price">${formatPrice(finalPrice)}</span>
                        </div>
                    </div>
                    <div style="margin-top: 16px;">
                        ${btnHtml}
                    </div>
                `;
                productGrid.appendChild(card);
            });
        }
    };

    // --- Filtering ---
    catChips.forEach(chip => {
        chip.addEventListener('click', () => {
            catChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-cat');
            renderProducts();
        });
    });

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderProducts();
    });

    // --- Cart Logic ---
    window.app = {
        switchView: (viewId) => {
            views.forEach(v => v.classList.remove('active'));
            document.getElementById(viewId).classList.add('active');
            window.scrollTo(0,0);
            if(viewId === 'view-checkout') renderCheckoutSummary();
        },

        addToCart: (productId, rxImage = null) => {
            const product = PRODUCTS.find(p => p.id === productId);
            if (!product) return;

            const finalPrice = product.discount > 0 ? product.price * (1 - product.discount/100) : product.price;
            
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: finalPrice,
                    img: product.img,
                    qty: 1,
                    rxImage: rxImage
                });
            }
            
            updateCartUI();
            cartOverlay.classList.add('active');
            cartSidebar.classList.add('active');
        },

        updateQty: (productId, delta) => {
            const item = cart.find(i => i.id === productId);
            if (item) {
                item.qty += delta;
                if (item.qty <= 0) {
                    cart = cart.filter(i => i.id !== productId);
                }
                updateCartUI();
            }
        },

        initRxUpload: (productId) => {
            const product = PRODUCTS.find(p => p.id === productId);
            pendingRxItem = product;
            rxItemName.textContent = product.name;
            
            // Reset modal
            rxInput.value = '';
            rxPreview.src = '';
            rxPreview.style.display = 'none';
            uploadPrompt.style.display = 'block';
            uploadArea.classList.remove('has-file');
            submitRxBtn.disabled = true;

            rxModalOverlay.classList.add('active');
        }
    };

    const updateCartUI = () => {
        // Calc Totals
        let subtotal = 0;
        let itemCount = 0;
        
        cart.forEach(item => {
            subtotal += (item.price * item.qty);
            itemCount += item.qty;
        });

        let deliveryFee = subtotal > FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_FEE;
        let total = subtotal + deliveryFee;

        // Update Badges & Text
        cartBadge.textContent = itemCount;
        cartSubtotalEl.textContent = formatPrice(subtotal);
        cartDeliveryEl.textContent = deliveryFee === 0 ? (subtotal > 0 ? 'FREE' : '$0.00') : formatPrice(deliveryFee);
        cartTotalEl.textContent = formatPrice(total);

        if (subtotal === 0) {
            deliveryMsg.textContent = `Add ${formatPrice(FREE_DELIVERY_THRESHOLD)} for FREE delivery!`;
            deliveryMsg.style.color = 'var(--gray-500)';
        } else if (subtotal < FREE_DELIVERY_THRESHOLD) {
            const diff = FREE_DELIVERY_THRESHOLD - subtotal;
            deliveryMsg.textContent = `Add ${formatPrice(diff)} more for FREE delivery!`;
            deliveryMsg.style.color = 'var(--gray-500)';
        } else {
            deliveryMsg.textContent = `🎉 You've unlocked FREE delivery!`;
            deliveryMsg.style.color = 'var(--emerald-600)';
        }

        // Render Items
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
            checkoutBtn.disabled = true;
        } else {
            checkoutBtn.disabled = false;
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="ci-img"><img src="${item.img}" alt="${item.name}"></div>
                    <div class="ci-details">
                        <div class="ci-name">${item.name}</div>
                        <div class="ci-price">${formatPrice(item.price)}</div>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="app.updateQty(${item.id}, -1)">-</button>
                            <div class="qty-val">${item.qty}</div>
                            <button class="qty-btn" onclick="app.updateQty(${item.id}, 1)">+</button>
                        </div>
                        ${item.rxImage ? `<div style="font-size: 0.7rem; color: var(--emerald-600); margin-top: 4px;">✓ Rx Uploaded</div>` : ''}
                    </div>
                </div>
            `).join('');
        }
    };

    // Sidebar Toggles
    cartToggle.addEventListener('click', () => {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('active');
    });
    const closeCartFunc = () => {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('active');
    };
    closeCart.addEventListener('click', closeCartFunc);
    cartOverlay.addEventListener('click', closeCartFunc);

    // --- Rx Modal Logic ---
    rxInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                rxPreview.src = ev.target.result;
                rxPreview.style.display = 'block';
                uploadPrompt.style.display = 'none';
                uploadArea.classList.add('has-file');
                submitRxBtn.disabled = false;
            };
            reader.readAsDataURL(file);
        }
    });

    const closeRx = () => {
        rxModalOverlay.classList.remove('active');
        pendingRxItem = null;
    };

    closeRxModal.addEventListener('click', closeRx);
    cancelRxBtn.addEventListener('click', closeRx);
    rxModalOverlay.addEventListener('click', (e) => {
        if(e.target === rxModalOverlay) closeRx();
    });

    submitRxBtn.addEventListener('click', () => {
        if (pendingRxItem && rxPreview.src) {
            app.addToCart(pendingRxItem.id, rxPreview.src);
            closeRx();
        }
    });

    // --- Checkout Logic ---
    checkoutBtn.addEventListener('click', () => {
        closeCartFunc();
        app.switchView('view-checkout');
    });

    const renderCheckoutSummary = () => {
        const list = document.getElementById('checkoutItemsList');
        list.innerHTML = cart.map(item => `
            <div style="display:flex; justify-content:space-between; font-size:0.875rem; margin-bottom:8px;">
                <span style="color:var(--gray-800)">${item.qty}x ${item.name}</span>
                <span style="font-weight:600;">${formatPrice(item.price * item.qty)}</span>
            </div>
        `).join('');

        let subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        let delivery = subtotal > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
        
        document.getElementById('coSubtotal').textContent = formatPrice(subtotal);
        document.getElementById('coDelivery').textContent = delivery === 0 ? 'FREE' : formatPrice(delivery);
        document.getElementById('coTotal').textContent = formatPrice(subtotal + delivery);
    };

    // Selectable Cards logic (Slots & Payments)
    const handleSelectable = (cards, hiddenInput) => {
        cards.forEach(card => {
            card.addEventListener('click', () => {
                cards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                hiddenInput.value = card.getAttribute('data-val');
            });
        });
    };
    handleSelectable(slotCards, selectedSlotInput);
    handleSelectable(paymentCards, selectedPaymentInput);

    // Checkout Validation & Submit
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        const inputs = checkoutForm.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            const group = input.closest('.form-group');
            if (!input.value.trim()) {
                group.classList.add('has-error');
                isValid = false;
            } else {
                group.classList.remove('has-error');
            }
            if (input.type === 'email' && input.value) {
                const ptrn = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!ptrn.test(input.value)) {
                    group.classList.add('has-error');
                    isValid = false;
                }
            }
        });

        // Clear errors on input
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('has-error');
            });
        });

        if (isValid) {
            placeOrderBtn.textContent = 'Processing...';
            placeOrderBtn.disabled = true;

            setTimeout(() => {
                // Setup Confirmation Screen
                document.getElementById('confOrderId').textContent = '#MD-' + Math.floor(100000 + Math.random() * 900000);
                document.getElementById('confDelivery').textContent = selectedSlotInput.value;
                document.getElementById('confPayment').textContent = selectedPaymentInput.value;
                
                // Clear Cart
                cart = [];
                updateCartUI();
                checkoutForm.reset();
                placeOrderBtn.textContent = 'Place Order';
                placeOrderBtn.disabled = false;
                
                app.switchView('view-confirmation');
            }, 1500);
        }
    });

    // Init
    renderProducts();
});