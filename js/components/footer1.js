// footer.js - Reusable Footer Component for Christmas Shop

class FooterComponent {
    constructor() {
        this.footerHtml = `
<!-- Footer Section Start-->
<div class="footer-section section bg-dark" style="background-image: url(img/bg/footer-bg.png)">
    <div class="container">
        
        <div class="row">
            <div class="col">

                <!-- Footer Top Start -->
                <div class="footer-top section pt-80 pb-50">
                    <div class="row">

                        <!-- Footer Widget -->
                        <div class="footer-widget col-lg-4 col-md-6 col-12 mb-40">

                            <img class="footer-logo" src="img/footer-logo.png" alt="logo">
                            <p>Contrary to popular belief, Lorem Ipsum is nosimply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over Lorem Ipsum is nosimply random text.</p>

                        </div>

                        <!-- Footer Widget -->
                        <div class="footer-widget col-lg-2 col-md-3 col-12 mb-40">

                            <h4 class="widget-title">Information</h4>

                            <ul>
                                <li><a href="about.html">About us</a></li>
                                <li><a href="services.html">Services</a></li>
                                <li><a href="team.html">Team member</a></li>
                                <li><a href="clients.html">Clinet</a></li>
                                <li><a href="portfolio.html">Portfolio</a></li>
                                <li><a href="contact.html">Contact us</a></li>
                            </ul>  

                        </div>

                        <!-- Footer Widget -->
                        <div class="footer-widget col-lg-2 col-md-3 col-12 mb-40">

                            <h4 class="widget-title">Categories</h4>

                            <ul>
                                <li><a href="shop.html?category=costumes">Costumes</a></li>
                                <li><a href="shop.html?category=lights">Lights</a></li>
                                <li><a href="shop.html?category=lights">Lights</a></li>
                                <li><a href="shop.html?category=trees">Christmas Trees</a></li>
                                <li><a href="shop.html?category=decorations">Decorations</a></li>
                            </ul>  

                        </div>

                        <!-- Footer Widget -->
                        <div class="footer-widget col-lg-4 col-md-6 col-12 mb-40">

                            <h4 class="widget-title">Contact Us</h4>

                            <ul>
                                <li><span>Address:</span> ur address goes here,street Crossroad 123</li>
                                <li><span>Phone:</span> +99 859 658 589 . +69 587 456 25</li>
                                <li><span>Fax:</span> +55 784 7585 . + 985 698 586</li>
                                <li><span>Email:</span> christ@email.com</li>
                            </ul>  

                        </div>

                    </div>
                </div><!-- Footer Top End -->
                
                <!-- Footer Bottom Start -->
                <div class="footer-bottom section text-center">
                    <p><a href="templateshub.net">Templates Hub</a></p>
                </div><!-- Footer Bottom End -->

            </div>
        </div>
        
    </div>
</div><!-- Footer Section End-->
        `;
    }

    // Insert footer into specified element
    insert(containerSelector = '#main-wrapper', position = 'append') {
        const container = document.querySelector(containerSelector);
        if (!container) {
            console.error(`Container "${containerSelector}" not found`);
            return;
        }

        if (position === 'prepend') {
            container.insertAdjacentHTML('afterbegin', this.footerHtml);
        } else if (position === 'append') {
            container.insertAdjacentHTML('beforeend', this.footerHtml);
        }

        this.initializeFooter();
    }

    // Initialize footer functionality
    initializeFooter() {
        // Update current year in copyright if needed
        this.updateCopyrightYear();
        
        // Initialize social links if needed
        this.initializeSocialLinks();
    }

    // Update copyright year
    updateCopyrightYear() {
        const yearElement = document.querySelector('.footer-bottom p');
        if (yearElement) {
            const currentYear = new Date().getFullYear();
            // Check if we need to update template credit with year
            const content = yearElement.innerHTML;
            if (content.includes('Templates Hub')) {
                yearElement.innerHTML = `&copy; ${currentYear} Christmas Gift Shop. Template by <a href="templateshub.net">Templates Hub</a>`;
            }
        }
    }

    // Initialize social media links (if you want to make them functional)
    initializeSocialLinks() {
        const socialLinks = {
            'fa-facebook': 'https://facebook.com',
            'fa-twitter': 'https://twitter.com',
            'fa-linkedin': 'https://linkedin.com',
            'fa-instagram': 'https://instagram.com',
            'fa-pinterest-p': 'https://pinterest.com'
        };

        // Update header social links
        const headerSocialLinks = document.querySelectorAll('.header-social a');
        headerSocialLinks.forEach(link => {
            const iconClass = Array.from(link.querySelector('i').classList)
                .find(cls => cls.startsWith('fa-'));
            if (iconClass && socialLinks[iconClass]) {
                link.href = socialLinks[iconClass];
                link.target = '_blank';
            }
        });
    }

    // Method to update footer contact info (if needed)
    updateContactInfo(newInfo) {
        const contactList = document.querySelector('.footer-widget:last-child ul');
        if (contactList && newInfo) {
            const items = contactList.querySelectorAll('li');
            
            if (newInfo.address) {
                items[0].innerHTML = `<span>Address:</span> ${newInfo.address}`;
            }
            if (newInfo.phone) {
                items[1].innerHTML = `<span>Phone:</span> ${newInfo.phone}`;
            }
            if (newInfo.fax) {
                items[2].innerHTML = `<span>Fax:</span> ${newInfo.fax}`;
            }
            if (newInfo.email) {
                items[3].innerHTML = `<span>Email:</span> <a href="mailto:${newInfo.email}">${newInfo.email}</a>`;
            }
        }
    }
}

// Create and export footer instance
const Footer = new FooterComponent();

// Auto-insert footer if script is loaded in body
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        Footer.insert('#main-wrapper', 'append');
    });
} else {
    Footer.insert('#main-wrapper', 'append');
}