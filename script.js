// ===== Popup يظهر أول زيارة فقط =====
window.addEventListener("load", () => {
    // لو الزائر شاف الرسالة قبل كده -> متظهرش تاني
    if (localStorage.getItem("devPopupShown") === "yes") return;

    const popup = document.getElementById("dev-popup");
    if (!popup) return; // احتياطي لو نسيت تحط الـ HTML في صفحة

    // طلوع + fade in
    setTimeout(() => {
        popup.style.top = "20px";
        popup.style.opacity = "1";
    }, 300);

    // نزول + fade out بعد 4 ثواني
    setTimeout(() => {
        popup.style.top = "-100px";
        popup.style.opacity = "0";
    }, 4300);

    // تسجيل إنه اتعرض مرة
    localStorage.setItem("devPopupShown", "yes");
});

document.addEventListener('DOMContentLoaded', () => {
    // ================= DOM Elements =================
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.querySelector('.menu-toggle');
    const themeBtn = document.getElementById('themeToggle');
    const langBtn = document.getElementById('langToggle');
    const html = document.documentElement;
    const body = document.body;
    const currentDateEl = document.getElementById('currentDate');

    // ================= Sidebar Toggle Logic =================
    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('active');
        });
    }

    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Close sidebar when clicking on a link (mobile)
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });

    // ================= Active Link Highlighting =================
    const currentPath = window.location.pathname.split("/").pop();
    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }

        if ((currentPath === "" || currentPath === "index.html") &&
            link.getAttribute('href') === "index.html") {
            link.classList.add('active');
        }
    });

    // ================= Dark Mode Logic =================
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeBtn) themeBtn.innerHTML = '<i class="fa-regular fa-sun"></i>';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');

            if (body.classList.contains('dark-mode')) {
                themeBtn.innerHTML = '<i class="fa-regular fa-sun"></i>';
                localStorage.setItem('theme', 'dark');
            } else {
                themeBtn.innerHTML = '<i class="fa-regular fa-moon"></i>';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // ================= Language Translations =================
    const translations = {
        ar: {
            brand: 'متجري',
            home: 'الرئيسية',
            products: 'المنتجات',
            add_product: 'إضافة منتج',
            customers: 'العملاء',
            overview: 'نظرة عامة',
            welcome_msg: 'مرحباً بك في لوحة التحكم',
            total_sales: 'إجمالي المبيعات',
            new_orders: 'طلبات جديدة',
            total_customers: 'عدد العملاء',
            revenue: 'الإيرادات',
            recent_orders: 'أحدث الطلبات',
            top_products: 'المنتجات الأكثر مبيعاً',
            order_id: 'رقم الطلب',
            customer_name: 'العميل',
            price: 'المبلغ',
            date: 'التاريخ',
            status: 'الحالة',
            search_placeholder: 'بحث...',
            status_completed: 'مكتمل',
            status_pending: 'قيد الانتظار',
            all_products: 'كل المنتجات',
            add_new: 'إضافة جديد',
            product_name: 'اسم المنتج',
            stock: 'المخزون',
            actions: 'إجراءات',
            view_all: 'عرض الكل',
            category: 'التصنيف',
            product_image: 'صورة المنتج',
            product_desc: 'وصف المنتج',
            save_btn: 'حفظ المنتج',
            cat_electronics: 'إلكترونيات',
            cat_clothes: 'ملابس',
            cat_accessories: 'اكسسوارات',
            customers_list: 'قائمة العملاء',
            filter: 'فلتر',
            new_customer: 'عميل جديد',
            phone_number: 'رقم الهاتف',
            total_orders_col: 'إجمالي الطلبات',
            join_date: 'تاريخ الانضمام',
            status_active: 'نشط',
            status_banned: 'محظور',
            prev: 'السابق',
            next: 'التالي'
        },
        en: {
            brand: 'MyStore',
            home: 'Dashboard',
            products: 'Products',
            add_product: 'Add Product',
            customers: 'Customers',
            overview: 'Overview',
            welcome_msg: 'Welcome to the Dashboard',
            total_sales: 'Total Sales',
            new_orders: 'New Orders',
            total_customers: 'Total Customers',
            revenue: 'Revenue',
            recent_orders: 'Recent Orders',
            top_products: 'Top Products',
            order_id: 'Order ID',
            customer_name: 'Customer',
            price: 'Price',
            date: 'Date',
            status: 'Status',
            search_placeholder: 'Search...',
            status_completed: 'Completed',
            status_pending: 'Pending',
            all_products: 'All Products',
            add_new: 'Add New',
            product_name: 'Product Name',
            stock: 'Stock',
            actions: 'Actions',
            view_all: 'View All',
            category: 'Category',
            product_image: 'Product Image',
            product_desc: 'Description',
            save_btn: 'Save Product',
            cat_electronics: 'Electronics',
            cat_clothes: 'Clothes',
            cat_accessories: 'Accessories',
            customers_list: 'Customers List',
            filter: 'Filter',
            new_customer: 'New Customer',
            phone_number: 'Phone Number',
            total_orders_col: 'Total Orders',
            join_date: 'Join Date',
            status_active: 'Active',
            status_banned: 'Banned',
            prev: 'Previous',
            next: 'Next'
        }
    };

    // ================= Language Switching =================
    function setLanguage(lang) {
        if (lang === 'en') {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'en');
        } else {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
        }

        localStorage.setItem('lang', lang);

        // Update all elements with data-i18n
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // Update placeholders
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.placeholder = translations[lang]['search_placeholder'];
        }

        // Update language button
        if (langBtn) {
            langBtn.innerHTML = lang === 'ar' ? '<b>EN</b>' : '<b>ع</b>';
        }
    }

    // Load saved language or default to Arabic
    const savedLang = localStorage.getItem('lang') || 'ar';
    setLanguage(savedLang);

    // Language toggle button
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const currentLang = html.getAttribute('lang');
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            setLanguage(newLang);
        });
    }

    // ================= Display Current Date =================
    if (currentDateEl) {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        const currentLang = html.getAttribute('lang');
        const dateString = now.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', options);
        currentDateEl.textContent = dateString;
    }

    // ================= Filter Buttons Logic =================
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // ================= Product Images Upload Preview =================
    const productImagesInput = document.getElementById('productImages');
    const imagesPreview = document.getElementById('imagesPreview');

    if (productImagesInput && imagesPreview) {
        productImagesInput.addEventListener('change', (e) => {
            imagesPreview.innerHTML = '';
            const files = Array.from(e.target.files);

            files.forEach((file, index) => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();

                    reader.onload = (event) => {
                        const imgWrapper = document.createElement('div');
                        imgWrapper.className = 'preview-image';
                        imgWrapper.innerHTML = `
                            <img src="${event.target.result}" alt="Preview ${index + 1}">
                            <button type="button" class="remove-image" data-index="${index}">
                                <i class="fa-solid fa-times"></i>
                            </button>
                        `;
                        imagesPreview.appendChild(imgWrapper);
                    };

                    reader.readAsDataURL(file);
                }
            });
        });

        // Remove image preview
        imagesPreview.addEventListener('click', (e) => {
            if (e.target.closest('.remove-image')) {
                e.target.closest('.preview-image').remove();
            }
        });
    }

    // ================= Form Validation =================
    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Basic validation
            const requiredInputs = addProductForm.querySelectorAll('[required]');
            let isValid = true;

            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });

            if (isValid) {
                // Show success message
                showNotification('تم إضافة المنتج بنجاح!', 'success');

                // Reset form after short delay
                setTimeout(() => {
                    addProductForm.reset();
                    if (imagesPreview) imagesPreview.innerHTML = '';
                }, 1500);
            } else {
                showNotification('الرجاء ملء جميع الحقول المطلوبة', 'error');
            }
        });
    }

    // ================= Notification System =================
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fa-solid fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ================= Table Checkboxes =================
    const selectAllCheckbox = document.querySelector('thead .checkbox');
    const rowCheckboxes = document.querySelectorAll('tbody .checkbox');

    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', (e) => {
            rowCheckboxes.forEach(checkbox => {
                checkbox.checked = e.target.checked;
            });
        });
    }

    // ================= Action Button Confirmations =================
    document.addEventListener('click', (e) => {
        if (e.target.closest('.action-btn.delete')) {
            e.preventDefault();
            if (confirm('هل أنت متأكد من حذف هذا العنصر؟')) {
                const row = e.target.closest('tr');
                row.style.opacity = '0';
                setTimeout(() => {
                    row.remove();
                    showNotification('تم الحذف بنجاح', 'success');
                }, 300);
            }
        }
    });

    // ================= Smooth Scroll =================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ================= Search Functionality =================
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const searchTerm = e.target.value.toLowerCase();
                const tableRows = document.querySelectorAll('tbody tr');

                tableRows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    if (text.includes(searchTerm)) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                });
            }, 300);
        });
    }

    // ================= Responsive Table Scroll Indicator =================
    const tableContainers = document.querySelectorAll('.table-container');
    tableContainers.forEach(container => {
        const table = container.querySelector('table');
        if (table && table.scrollWidth > container.clientWidth) {
            container.classList.add('has-scroll');
        }
    });

    // ================= Loading State =================
    window.showLoading = () => {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = '<div class="spinner"></div>';
        document.body.appendChild(loader);
    };

    window.hideLoading = () => {
        const loader = document.querySelector('.page-loader');
        if (loader) loader.remove();
    };

    // ================= Initialize Tooltips =================
    const tooltipElements = document.querySelectorAll('[title]');
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', function () {
            const title = this.getAttribute('title');
            if (title) {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = title;
                document.body.appendChild(tooltip);

                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
                tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';

                this.setAttribute('data-tooltip-id', Date.now());
                tooltip.setAttribute('data-tooltip-id', this.getAttribute('data-tooltip-id'));
            }
        });

        el.addEventListener('mouseleave', function () {
            const tooltipId = this.getAttribute('data-tooltip-id');
            const tooltip = document.querySelector(`.tooltip[data-tooltip-id="${tooltipId}"]`);
            if (tooltip) tooltip.remove();
        });
    });

    // ================= Console Welcome Message =================
    console.log('%c🎨 Dashboard Pro', 'font-size: 20px; color: #4f46e5; font-weight: bold');
    console.log('%cWelcome to the Professional Dashboard!', 'font-size: 14px; color: #64748b');
});