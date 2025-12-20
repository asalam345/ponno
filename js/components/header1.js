// header.js - Reusable Header Component for Christmas Shop

class HeaderComponent {
    constructor() {
        this.headerHtml = `
<!-- Header Section Start -->
<div class="header-section section">
   
    <!-- Header Top Start -->
    <div class="header-top">
        <div class="container">
            <div class="row">
                <div class="col">

                    <!-- Header Top Wrapper Start -->
                    <div class="header-top-wrapper">
                        <div class="row">

                            <!-- Header Social -->
                            <div class="header-social col-md-4 col-12">
                                <a href="#"><i class="fa fa-facebook"></i></a>
                                <a href="#"><i class="fa fa-twitter"></i></a>
                                <a href="#"><i class="fa fa-linkedin"></i></a>
                                <a href="#"><i class="fa fa-instagram"></i></a>
                                <a href="#"><i class="fa fa-pinterest-p"></i></a>
                            </div>

                            <!-- Header Logo -->
                            <div class="header-logo col-md-4 col-12">
                                <a href="index.html" class="logo"><img src="img/logo.png" alt="logo"></a>
                            </div>

                            <!-- Account Menu -->
                            <div class="account-menu col-md-4 col-12">
                                <ul>
                                    <li><a href="#">My Account</a></li>
                                    <li><a href="wishlist.html">Wishlist</a></li>
                                    <li><a href="#" data-toggle="dropdown"><i class="fa fa-shopping-cart"></i><span class="num">2</span></a>
                                        
                                        <!-- Mini Cart -->
                                        <div class="mini-cart-brief dropdown-menu text-left">
                                            <!-- Cart Products -->
                                            <div class="all-cart-product clearfix">
                                                <div class="single-cart clearfix">
                                                    <div class="cart-image">
                                                        <a href="product-details.html"><img src="img/cart/1.jpg" alt=""></a>
                                                    </div>
                                                    <div class="cart-info">
                                                        <h5><a href="product-details.html">Holiday Candle</a></h5>
                                                        <p>1 x £9.00</p>
                                                        <a href="#" class="cart-delete" title="Remove this item"><i class="fa fa-trash-o"></i></a>
                                                    </div>
                                                </div>
                                                <div class="single-cart clearfix">
                                                    <div class="cart-image">
                                                        <a href="product-details.html"><img src="img/cart/2.jpg" alt=""></a>
                                                    </div>
                                                    <div class="cart-info">
                                                        <h5><a href="product-details.html">Christmas Tree</a></h5>
                                                        <p>1 x £9.00</p>
                                                        <a href="#" class="cart-delete" title="Remove this item"><i class="fa fa-trash-o"></i></a>
                                                    </div>
                                                </div>
                                            </div>
                                            <!-- Cart Total -->
                                            <div class="cart-totals">
                                                <h5>Total <span>£12.00</span></h5>
                                            </div>
                                            <!-- Cart Button -->
                                            <div class="cart-bottom  clearfix">
                                                <a href="checkout.html">Check out</a>
                                            </div>
                                        </div>
                                        
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div><!-- Header Top Wrapper End -->

                </div>
            </div>
        </div>
    </div><!-- Header Top End -->
    
    <!-- Header Bottom Start -->
    <div class="header-bottom section">
        <div class="container">
            <div class="row">
               
                <!-- Header Bottom Wrapper Start -->
                <div class="header-bottom-wrapper text-center col">

                    <!-- Header Bottom Logo -->
                    <div class="header-bottom-logo">
                        <a href="index.html" class="logo"><img src="img/logo.png" alt="logo"></a>
                    </div>

                    <!-- Main Menu -->
                    <nav id="main-menu" class="main-menu">
                        <ul>
                            <li class="active"><a href="index.html">home</a></li>
                            <li><a href="shop.html">All Products</a></li>
                            <li><a href="about.html">about</a></li>
                            <li><a href="blog.html">blog</a>
                                <ul class="sub-menu">
                                    <li><a href="blog.html">blog page</a></li>
                                    <li><a href="blog-details.html">blog details</a></li>
                                </ul>
                            </li>
                            <li><a href="contact.html">contact</a></li>
                        </ul>
                    </nav>

                    <!-- Header Search -->
                    <div class="header-search">
                        
                        <!-- Search Toggle -->
                        <button class="search-toggle"><i class="ion-ios-search-strong"></i></button>
                        
                        <!-- Search Form -->
                        <div class="header-search-form">
                            <form action="#">
                                <input type="text" placeholder="Search...">
                                <button><i class="ion-ios-search-strong"></i></button>
                            </form>
                        </div>
                        
                    </div>
                    
                    <!-- Mobile Menu -->
                    <div class="mobile-menu section d-md-none"></div>

                </div><!-- Header Bottom Wrapper End -->
                
            </div>
        </div>
    </div><!-- Header Bottom End -->
    
</div><!-- Header Section End -->
        `;
    }

    // Insert header into specified element or at top of body
    insert(containerSelector = 'body', position = 'prepend') {
        const container = document.querySelector(containerSelector);
        if (!container) {
            console.error(`Container "${containerSelector}" not found`);
            return;
        }

        if (position === 'prepend') {
            container.insertAdjacentHTML('afterbegin', this.headerHtml);
        } else if (position === 'append') {
            container.insertAdjacentHTML('beforeend', this.headerHtml);
        }

        this.initializeHeader();
    }

    // Initialize header functionality
    initializeHeader() {
        // Set active menu item based on current page
        this.setActiveMenuItem();
        
        // Initialize cart dropdown
        this.initializeCartDropdown();
        
        // Initialize search toggle
        this.initializeSearchToggle();
    }

    // Set active menu item based on current URL
    setActiveMenuItem() {
        const currentPage = window.location.pathname.split('/').pop();
        const menuItems = document.querySelectorAll('#main-menu li a');
        
        menuItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href === currentPage || 
                (currentPage === '' && href === 'index.html') ||
                (href.includes(currentPage.replace('.html', '')) && currentPage !== '')) {
                item.parentElement.classList.add('active');
            } else {
                item.parentElement.classList.remove('active');
            }
        });
    }

    // Initialize cart dropdown functionality
    initializeCartDropdown() {
        const cartTrigger = document.querySelector('.account-menu a[data-toggle="dropdown"]');
        const cartDropdown = document.querySelector('.mini-cart-brief');
        
        if (cartTrigger && cartDropdown) {
            cartTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                cartDropdown.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!cartTrigger.contains(e.target) && !cartDropdown.contains(e.target)) {
                    cartDropdown.classList.remove('show');
                }
            });
        }

        // Initialize cart delete buttons
        const deleteButtons = document.querySelectorAll('.cart-delete');
        deleteButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.removeCartItem(button.closest('.single-cart'));
            });
        });
    }

    // Remove cart item
    removeCartItem(itemElement) {
        if (itemElement) {
            itemElement.remove();
            this.updateCartCount();
            this.updateCartTotal();
        }
    }

    // Update cart item count
    updateCartCount() {
        const cartItems = document.querySelectorAll('.single-cart');
        const cartCount = document.querySelector('.account-menu .num');
        if (cartCount) {
            cartCount.textContent = cartItems.length;
        }
    }

    // Update cart total
    updateCartTotal() {
        const cartItems = document.querySelectorAll('.single-cart');
        let total = 0;
        
        cartItems.forEach(item => {
            const priceText = item.querySelector('p').textContent;
            const price = parseFloat(priceText.match(/\d+\.?\d*/)[0]);
            const quantity = parseInt(priceText.match(/^\d+/)[0]) || 1;
            total += price * quantity;
        });
        
        const totalElement = document.querySelector('.cart-totals span');
        if (totalElement) {
            totalElement.textContent = `£${total.toFixed(2)}`;
        }
    }

    // Initialize search toggle
    initializeSearchToggle() {
        const searchToggle = document.querySelector('.search-toggle');
        const searchForm = document.querySelector('.header-search-form');
        
        if (searchToggle && searchForm) {
            searchToggle.addEventListener('click', () => {
                searchForm.classList.toggle('active');
                if (searchForm.classList.contains('active')) {
                    searchForm.querySelector('input').focus();
                }
            });

            // Close search when clicking outside
            document.addEventListener('click', (e) => {
                if (!searchToggle.contains(e.target) && !searchForm.contains(e.target)) {
                    searchForm.classList.remove('active');
                }
            });
        }
    }

    // Update cart with new item (can be called externally)
    addToCart(product) {
        const cartContainer = document.querySelector('.all-cart-product');
        
        if (cartContainer) {
            const cartItem = document.createElement('div');
            cartItem.className = 'single-cart clearfix';
            cartItem.innerHTML = `
                <div class="cart-image">
                    <a href="${product.url || 'product-details.html'}"><img src="${product.image}" alt="${product.name}"></a>
                </div>
                <div class="cart-info">
                    <h5><a href="${product.url || 'product-details.html'}">${product.name}</a></h5>
                    <p>${product.quantity || 1} x £${product.price.toFixed(2)}</p>
                    <a href="#" class="cart-delete" title="Remove this item"><i class="fa fa-trash-o"></i></a>
                </div>
            `;
            
            // Add delete functionality
            const deleteBtn = cartItem.querySelector('.cart-delete');
            deleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.removeCartItem(cartItem);
            });
            
            cartContainer.appendChild(cartItem);
            this.updateCartCount();
            this.updateCartTotal();
        }
    }
}

// Create and export header instance
const Header = new HeaderComponent();

// Auto-insert header if script is loaded in body
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        Header.insert('#main-wrapper', 'prepend');
    });
} else {
    Header.insert('#main-wrapper', 'prepend');
}