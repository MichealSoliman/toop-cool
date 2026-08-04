const servicesLinks = [
    { name: "تنظيف وغسيل المكيفات", icon: "🧹", url: "/ac-cleaning-and-washing-in-jeddah/" },
    { name: "فك وتركيب المكيفات", icon: "🔧", url: "/ac-removal-installation-jeddah/" },
    { name: "صيانة وإصلاح المكيفات", icon: "🛠️", url: "/ac-maintenance-repair-jeddah/" },
    { name: "تمديد مواسير النحاس", icon: "🔗", url: "/ac-copper-piping-extension-jeddah/" },
    { name: "تعبئة وفحص الفريون", icon: "❄️", url: "/ac-freon-recharging-in-jeddah/" },
    { name: "تركيب مكيفات سبليت", icon: "❄️", url: "/ac-split-installation-jeddah/" }
];

document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname;

    // --- 1. Desktop Dropdown ---
    // Find all buttons containing "الخدمات"
    const allButtons = document.querySelectorAll('button');
    allButtons.forEach(btn => {
        if (btn.textContent.includes('الخدمات') && btn.textContent.includes('▼')) {
            // Find the next sibling div which is the dropdown
            const parent = btn.parentElement;
            if (parent && parent.classList.contains('group')) {
                const dropdownDiv = parent.querySelector('div.absolute');
                if (dropdownDiv) {
                    dropdownDiv.innerHTML = servicesLinks.map((link, index) => {
                        const isFirst = index === 0;
                        const borderClass = isFirst ? '' : 'border-t border-gray-50';
                        const isActive = currentPath === link.url || currentPath === link.url.slice(0, -1) || currentPath + '/' === link.url;
                        const activeClass = isActive ? 'font-bold text-secondary' : 'text-gray-800';
                        return `<a href="${link.url}" class="block px-4 py-2 text-sm ${activeClass} hover:bg-primary/5 hover:text-secondary transition text-right ${borderClass}">${link.name}</a>`;
                    }).join('');
                }
            }
        }
    });

    // --- 2. Mobile Menu (optional enhancements) ---
    // In the mobile menu, the user has hardcoded links to each service.
    // If they want the mobile menu to also be a dropdown, we can transform it here.
    // Let's find the mobile menu container.
    const mobileMenu = document.getElementById('mobileMenu') || document.getElementById('mobile-menu');
    if (mobileMenu) {
        // Find the "الخدمات" button in mobile if it exists, otherwise we'll create a dropdown for services
        // To make it easy without breaking their existing design, let's look for existing service links and replace them
        // Actually, the user asked for a dropdown in all pages ("والدروب دوون يبقي في كل الصفحات").
        // Let's see if there is an easy way to inject it. We will leave mobile as is unless they specifically meant mobile too.
        // If they did mean mobile, it's best to create an accordion.
        
        // Let's create an accordion for mobile if it doesn't exist
        const links = Array.from(mobileMenu.querySelectorAll('a'));
        const aboutLink = links.find(a => a.textContent.includes('من نحن'));
        const contactLink = links.find(a => a.textContent.includes('تواصل معنا') || a.textContent.includes('المدونة'));
        
        if (aboutLink) {
            // Check if we already injected
            if (!document.getElementById('mobile-services-accordion')) {
                // Remove existing hardcoded service links
                links.forEach(a => {
                    const isServiceLink = servicesLinks.some(s => s.url === a.getAttribute('href') || s.url.slice(0,-1) === a.getAttribute('href'));
                    if (isServiceLink) {
                        a.remove();
                    }
                });

                // Create accordion
                const accordionHtml = `
                <div id="mobile-services-accordion" class="w-full">
                    <button id="mobile-services-btn" class="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-primary/5 transition-all duration-300 text-dark font-semibold">
                        <div class="flex items-center gap-3">
                            <span class="text-primary">🛠️</span> الخدمات
                        </div>
                        <span id="mobile-services-icon" class="transition-transform duration-300">▼</span>
                    </button>
                    <div id="mobile-services-list" class="hidden flex-col gap-1 pl-4 pr-2 py-2 bg-gray-50/50 rounded-lg mt-1">
                        ${servicesLinks.map((link) => {
                            const isActive = currentPath === link.url || currentPath === link.url.slice(0, -1);
                            const activeClass = isActive ? 'font-bold text-secondary' : 'text-dark font-medium';
                            return `<a href="${link.url}" class="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-primary/10 transition-all duration-300 ${activeClass} text-sm">
                                <span class="text-primary opacity-80">${link.icon}</span> ${link.name}
                            </a>`;
                        }).join('')}
                    </div>
                </div>`;
                
                aboutLink.insertAdjacentHTML('afterend', accordionHtml);
                
                // Add toggle logic
                const btn = document.getElementById('mobile-services-btn');
                const list = document.getElementById('mobile-services-list');
                const icon = document.getElementById('mobile-services-icon');
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    list.classList.toggle('hidden');
                    list.classList.toggle('flex');
                    if (list.classList.contains('hidden')) {
                        icon.style.transform = 'rotate(0deg)';
                    } else {
                        icon.style.transform = 'rotate(180deg)';
                    }
                });
            }
        }
    }
});
