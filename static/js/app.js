/**
 * AI-GOS — AI Governance Operating System
 * Main Application JavaScript
 */

// ─── Alpine.js Layout Controller ──────────────────────────────────────────
function appLayout() {
    return {
        sidebarOpen: window.innerWidth >= 1024,
        openCommandPalette: false,
        commandQuery: '',
        showNotifications: false,
        darkMode: document.documentElement.classList.contains('dark'),

        toggleTheme() {
            this.darkMode = !this.darkMode;
            if (this.darkMode) {
                document.documentElement.classList.add('dark');
                localStorage.setItem('ai-gos-theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('ai-gos-theme', 'light');
            }
        },

        commands: [
            { name: 'Executive Dashboard', description: 'Real-time governance overview', url: '/dashboard', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21V7.5l-6 3.75L12 21z"/></svg>' },
            { name: 'AI Asset Discovery', description: 'Complete AI asset inventory', url: '/assets', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>' },
            { name: 'Agent Governance', description: 'AI agent network and workflows', url: '/agents', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>' },
            { name: 'Policy Engine', description: 'Governance policy management', url: '/policies', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>' },
            { name: 'Risk Center', description: 'Risk analysis and mitigation', url: '/risks', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>' },
            { name: 'Compliance Center', description: 'Multi-framework compliance tracking', url: '/compliance', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>' },
            { name: 'AI Security Center', description: 'Threat detection and response', url: '/security', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>' },
            { name: 'AI Security Center', description: 'Threat detection and response', url: '/security', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>' },
            { name: 'Optimize Center', description: 'Cost, performance, and resource optimization', url: '/optimize', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>' },
            { name: 'AI Copilot', description: 'AI governance assistant', url: '/copilot', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"/></svg>' },
        ],

        get filteredCommands() {
            if (!this.commandQuery) return this.commands;
            const q = this.commandQuery.toLowerCase();
            return this.commands.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.description.toLowerCase().includes(q)
            );
        },

        navigateCommand() {
            if (this.filteredCommands.length > 0) {
                window.location.href = this.filteredCommands[0].url;
            }
        },

        toggleSidebar() {
            this.sidebarOpen = !this.sidebarOpen;
        },

        init() {
            // Toggle command palette on custom event (Cmd+K)
            document.addEventListener('toggle-command-palette', () => {
                this.openCommandPalette = !this.openCommandPalette;
            });

            // Handle keyboard shortcut
            this.$watch('openCommandPalette', (val) => {
                if (val) {
                    this.$nextTick(() => {
                        if (this.$refs.commandInput) {
                            this.$refs.commandInput.focus();
                        }
                    });
                }
            });

            // Resize handler
            window.addEventListener('resize', () => {
                if (window.innerWidth < 768) {
                    this.sidebarOpen = false;
                }
            });
        },
    };
}

// ─── Ripple Button Effect ──────────────────────────────────────────────────
document.addEventListener('click', function(e) {
    const btn = e.target.closest('.ripple-btn');
    if (!btn) return;

    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
    ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
});

// ─── Magnetic Button Effect ────────────────────────────────────────────────
document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        this.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });
    btn.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// ─── Parallax Effect for Landing ───────────────────────────────────────────
document.addEventListener('mousemove', function(e) {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(el => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.05;
        const x = (window.innerWidth / 2 - e.clientX) * speed;
        const y = (window.innerHeight / 2 - e.clientY) * speed;
        el.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ─── Intersection Observer for Animated Entries ────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.observe-animation').forEach(el => observer.observe(el));
});

// ─── Live Clock ────────────────────────────────────────────────────────────
function updateLiveClock() {
    const clocks = document.querySelectorAll('.live-clock');
    clocks.forEach(el => {
        el.textContent = new Date().toLocaleTimeString();
    });
}
setInterval(updateLiveClock, 1000);
updateLiveClock();

// ─── Console Easter Egg ────────────────────────────────────────────────────
console.log('%c AI-GOS v1.0 ',
    'background: linear-gradient(135deg, #00d4ff, #7c3aed); color: white; font-size: 20px; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
console.log('%c The World\'s First AI Governance Operating System ',
    'color: #94a3b8; font-size: 12px;');
console.log('%c 🛡️ Govern Every AI. Everywhere. ',
    'color: #00d4ff; font-size: 11px;');
