/* =========================================================
   Unified 3D Studio Icon System (100% Frontend / Static)
   Consistent top-left studio lighting, glossy bevels,
   and portfolio-matched gradients (#8b5cf6, #06b6d4, #f472b6).
   ========================================================= */

(function () {
    const SVG_NS = 'http://www.w3.org/2000/svg';

    function injectSharedDefs() {
        if (document.getElementById('icons3d-defs-sprite')) return;
        const sprite = document.createElementNS(SVG_NS, 'svg');
        sprite.setAttribute('id', 'icons3d-defs-sprite');
        sprite.setAttribute('aria-hidden', 'true');
        sprite.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
        sprite.innerHTML = `
            <defs>
                <!-- 3D Violet -->
                <linearGradient id="g3d-violet" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#ddd6fe"/>
                    <stop offset="45%" stop-color="#8b5cf6"/>
                    <stop offset="100%" stop-color="#4c1d95"/>
                </linearGradient>
                <!-- 3D Cyan -->
                <linearGradient id="g3d-cyan" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#cffafe"/>
                    <stop offset="45%" stop-color="#06b6d4"/>
                    <stop offset="100%" stop-color="#155e75"/>
                </linearGradient>
                <!-- 3D Pink -->
                <linearGradient id="g3d-pink" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#fce7f3"/>
                    <stop offset="45%" stop-color="#f472b6"/>
                    <stop offset="100%" stop-color="#9d174d"/>
                </linearGradient>
                <!-- 3D Gold -->
                <linearGradient id="g3d-gold" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#fef3c7"/>
                    <stop offset="45%" stop-color="#f59e0b"/>
                    <stop offset="100%" stop-color="#92400e"/>
                </linearGradient>
                <!-- 3D Emerald -->
                <linearGradient id="g3d-emerald" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#d1fae5"/>
                    <stop offset="45%" stop-color="#10b981"/>
                    <stop offset="100%" stop-color="#065f46"/>
                </linearGradient>
                <!-- 3D Orange/Coral -->
                <linearGradient id="g3d-orange" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#ffedd5"/>
                    <stop offset="45%" stop-color="#f97316"/>
                    <stop offset="100%" stop-color="#9a3412"/>
                </linearGradient>
                <!-- 3D Glass Highlight -->
                <linearGradient id="g3d-glass" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"/>
                    <stop offset="50%" stop-color="#ffffff" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0.05"/>
                </linearGradient>
                <!-- 3D Obsidian Base -->
                <linearGradient id="g3d-dark" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#475569"/>
                    <stop offset="50%" stop-color="#1e293b"/>
                    <stop offset="100%" stop-color="#090d16"/>
                </linearGradient>
                <!-- 3D Specular Gloss -->
                <radialGradient id="g3d-shine" cx="30%" cy="25%" r="55%">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>
                    <stop offset="60%" stop-color="#ffffff" stop-opacity="0.15"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                </radialGradient>
                <!-- Soft 3D Drop Shadow -->
                <filter id="f3d-shadow" x="-20%" y="-20%" width="140%" height="145%">
                    <feDropShadow dx="0" dy="2.5" stdDeviation="1.8" flood-color="#020617" flood-opacity="0.6"/>
                </filter>
            </defs>
        `;
        document.body.insertBefore(sprite, document.body.firstChild);
    }

    const ICONS = {
        'rocket': `
            <path d="M18 4C18 4 28 4 28 14C28 20 23 24 19 25L15 21C16 17 20 12 26 12" fill="url(#g3d-violet)"/>
            <path d="M10 15L6 19L11 21L13 26L17 22" fill="url(#g3d-pink)"/>
            <path d="M27 5C21 5 14 10 12 18L14 20C22 18 27 11 27 5Z" fill="url(#g3d-cyan)"/>
            <circle cx="20.5" cy="11.5" r="2.6" fill="url(#g3d-dark)" stroke="url(#g3d-glass)" stroke-width="1"/>
            <circle cx="19.8" cy="10.8" r="0.9" fill="#fff" opacity="0.85"/>
            <path d="M9 23C7 25 6.5 27.5 6.5 27.5C6.5 27.5 9 27 11 25" fill="url(#g3d-gold)"/>
        `,
        'envelope': `
            <rect x="4" y="8" width="24" height="17" rx="4" fill="url(#g3d-violet)"/>
            <path d="M4 11L16 19L28 11V10C28 8.9 27.1 8 26 8H6C4.9 8 4 8.9 4 10V11Z" fill="url(#g3d-cyan)"/>
            <path d="M4 11L16 19L28 11" fill="none" stroke="url(#g3d-glass)" stroke-width="1.2"/>
            <ellipse cx="11" cy="10.5" rx="5" ry="1.5" fill="url(#g3d-shine)"/>
        `,
        'python': `
            <path d="M15.8 4C11.2 4 11.5 6 11.5 6V8.5H16V9.5H9.2C9.2 9.5 6 9.1 6 14.2C6 19.3 8.8 19.1 8.8 19.1H10.7V16.4C10.7 16.4 10.6 13.6 13.4 13.6H18.3C18.3 13.6 20.8 13.6 20.8 11.2V6.6C20.8 6.6 21.2 4 15.8 4Z" fill="url(#g3d-cyan)"/>
            <circle cx="13.5" cy="6.6" r="1.1" fill="#fff"/>
            <path d="M16.2 28C20.8 28 20.5 26 20.5 26V23.5H16V22.5H22.8C22.8 22.5 26 22.9 26 17.8C26 12.7 23.2 12.9 23.2 12.9H21.3V15.6C21.3 15.6 21.4 18.4 18.6 18.4H13.7C13.7 18.4 11.2 18.4 11.2 20.8V25.4C11.2 25.4 10.8 28 16.2 28Z" fill="url(#g3d-gold)"/>
            <circle cx="18.5" cy="25.4" r="1.1" fill="#fff"/>
        `,
        'brain': `
            <path d="M15.5 6C12.2 6 10 8.2 10 10.8C7.8 11.3 6.5 13.2 6.5 15.5C6.5 17.5 7.6 19.2 9.2 20C9.1 22.6 11.2 25 14 25H15.5V6Z" fill="url(#g3d-pink)"/>
            <path d="M16.5 6C19.8 6 22 8.2 22 10.8C24.2 11.3 25.5 13.2 25.5 15.5C25.5 17.5 24.4 19.2 22.8 20C22.9 22.6 20.8 25 18 25H16.5V6Z" fill="url(#g3d-violet)"/>
            <path d="M11 12C12.5 12 13 13.2 12.2 14.2M21 12C19.5 12 19 13.2 19.8 14.2M11 18.5C12.5 18.5 13 17.3 12.2 16.5M21 18.5C19.5 18.5 19 17.3 19.8 16.5" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
            <ellipse cx="12" cy="9.5" rx="2.5" ry="1.3" fill="url(#g3d-shine)"/>
        `,
        'robot': `
            <rect x="14.5" y="4" width="3" height="4" rx="1.5" fill="url(#g3d-cyan)"/>
            <circle cx="16" cy="4.2" r="2" fill="url(#g3d-pink)"/>
            <rect x="6" y="8" width="20" height="16" rx="5" fill="url(#g3d-violet)"/>
            <rect x="8.5" y="11" width="15" height="9" rx="3" fill="url(#g3d-dark)"/>
            <circle cx="12.5" cy="15.5" r="2.1" fill="url(#g3d-cyan)"/>
            <circle cx="19.5" cy="15.5" r="2.1" fill="url(#g3d-cyan)"/>
            <circle cx="12" cy="14.8" r="0.7" fill="#fff"/>
            <circle cx="19" cy="14.8" r="0.7" fill="#fff"/>
            <rect x="11" y="25" width="10" height="3" rx="1.5" fill="url(#g3d-cyan)"/>
        `,
        'bolt': `
            <path d="M17.5 3.5L7.5 17.5H15L13.5 28.5L24.5 14H16.8L17.5 3.5Z" fill="url(#g3d-cyan)"/>
            <path d="M17.5 3.5L11.5 12L15.5 12.5L17.5 3.5Z" fill="url(#g3d-glass)"/>
        `,
        'projects-graph': `
            <line x1="9" y1="16" x2="22" y2="9" stroke="url(#g3d-glass)" stroke-width="2.2"/>
            <line x1="9" y1="16" x2="22" y2="23" stroke="url(#g3d-glass)" stroke-width="2.2"/>
            <line x1="22" y1="9" x2="22" y2="23" stroke="url(#g3d-glass)" stroke-width="2"/>
            <circle cx="9" cy="16" r="4.5" fill="url(#g3d-violet)"/>
            <circle cx="22" cy="9" r="4" fill="url(#g3d-cyan)"/>
            <circle cx="22" cy="23" r="4" fill="url(#g3d-pink)"/>
            <circle cx="7.8" cy="14.6" r="1.4" fill="#fff" opacity="0.75"/>
            <circle cx="20.8" cy="7.8" r="1.2" fill="#fff" opacity="0.75"/>
        `,
        'code-brackets': `
            <rect x="4" y="6" width="24" height="20" rx="5" fill="url(#g3d-dark)" stroke="url(#g3d-glass)" stroke-width="1"/>
            <path d="M12.5 11.5L8 16L12.5 20.5" fill="none" stroke="url(#g3d-cyan)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M19.5 11.5L24 16L19.5 20.5" fill="none" stroke="url(#g3d-pink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="17.2" y1="10.5" x2="14.8" y2="21.5" stroke="url(#g3d-violet)" stroke-width="2.2" stroke-linecap="round"/>
        `,
        'certificate': `
            <path d="M12 18L10 28L16 24.5L22 28L20 18Z" fill="url(#g3d-pink)"/>
            <circle cx="16" cy="13" r="8.5" fill="url(#g3d-gold)"/>
            <circle cx="16" cy="13" r="5.8" fill="url(#g3d-violet)"/>
            <path d="M16 9.5L17.1 11.7L19.5 12L17.7 13.7L18.2 16L16 14.9L13.8 16L14.3 13.7L12.5 12L14.9 11.7Z" fill="url(#g3d-gold)"/>
        `,
        'trend-up': `
            <path d="M16 6L25 16H19.5V26H12.5V16H7L16 6Z" fill="url(#g3d-emerald)"/>
            <path d="M16 6L21 12H16V6Z" fill="url(#g3d-glass)"/>
        `,
        'trend-flat': `
            <rect x="6" y="13" width="20" height="6" rx="3" fill="url(#g3d-cyan)"/>
            <rect x="8" y="14" width="10" height="2" rx="1" fill="url(#g3d-glass)"/>
        `,
        'map-pin': `
            <path d="M16 4C10.5 4 6 8.5 6 14C6 21.5 16 28.5 16 28.5C16 28.5 26 21.5 26 14C26 8.5 21.5 4 16 4Z" fill="url(#g3d-pink)"/>
            <circle cx="16" cy="13.5" r="4.5" fill="url(#g3d-dark)"/>
            <circle cx="14.8" cy="12.3" r="1.5" fill="url(#g3d-cyan)"/>
        `,
        'grad-cap': `
            <path d="M8 16V22.5C8 24.5 11.6 26.5 16 26.5C20.4 26.5 24 24.5 24 22.5V16L16 19.5L8 16Z" fill="url(#g3d-violet)"/>
            <path d="M3 13L16 7L29 13L16 19L3 13Z" fill="url(#g3d-cyan)"/>
            <path d="M26 14.5V22" stroke="url(#g3d-gold)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="26" cy="23" r="1.8" fill="url(#g3d-gold)"/>
        `,
        'briefcase': `
            <path d="M12 8V6C12 4.9 12.9 4 14 4H18C19.1 4 20 4.9 20 6V8" fill="none" stroke="url(#g3d-cyan)" stroke-width="2.4"/>
            <rect x="4" y="8" width="24" height="18" rx="4" fill="url(#g3d-violet)"/>
            <path d="M4 13H28V16C28 16 20 18 16 18C12 18 4 16 4 16V13Z" fill="url(#g3d-glass)"/>
            <rect x="13.5" y="15.5" width="5" height="3.5" rx="1" fill="url(#g3d-gold)"/>
        `,
        'branch': `
            <path d="M10 9V23M22 10C22 14.5 10 14.5 10 19" fill="none" stroke="url(#g3d-cyan)" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="10" cy="8" r="3.5" fill="url(#g3d-violet)"/>
            <circle cx="22" cy="9" r="3.5" fill="url(#g3d-pink)"/>
            <circle cx="10" cy="24" r="3.5" fill="url(#g3d-emerald)"/>
        `,
        'building': `
            <rect x="6" y="5" width="14" height="23" rx="3" fill="url(#g3d-violet)"/>
            <rect x="18" y="11" width="8" height="17" rx="2" fill="url(#g3d-cyan)"/>
            <rect x="9.5" y="9" width="3" height="3" rx="0.8" fill="#fff" opacity="0.85"/>
            <rect x="14" y="9" width="3" height="3" rx="0.8" fill="#fff" opacity="0.85"/>
            <rect x="9.5" y="14" width="3" height="3" rx="0.8" fill="#fff" opacity="0.85"/>
            <rect x="14" y="14" width="3" height="3" rx="0.8" fill="#fff" opacity="0.85"/>
            <rect x="11.5" y="21" width="4" height="7" rx="1" fill="url(#g3d-gold)"/>
        `,
        'calendar': `
            <rect x="4" y="7" width="24" height="20" rx="4" fill="url(#g3d-dark)" stroke="url(#g3d-glass)" stroke-width="1"/>
            <path d="M4 11C4 8.8 5.8 7 8 7H24C26.2 7 28 8.8 28 11V13.5H4V11Z" fill="url(#g3d-pink)"/>
            <rect x="9" y="4" width="3" height="5" rx="1.5" fill="url(#g3d-cyan)"/>
            <rect x="20" y="4" width="3" height="5" rx="1.5" fill="url(#g3d-cyan)"/>
            <circle cx="11" cy="18" r="1.6" fill="url(#g3d-cyan)"/>
            <circle cx="16" cy="18" r="1.6" fill="url(#g3d-violet)"/>
            <circle cx="21" cy="18" r="1.6" fill="url(#g3d-cyan)"/>
            <circle cx="11" cy="22.5" r="1.6" fill="url(#g3d-violet)"/>
            <circle cx="16" cy="22.5" r="1.6" fill="url(#g3d-gold)"/>
        `,
        'tasks': `
            <rect x="5" y="5" width="22" height="22" rx="5" fill="url(#g3d-violet)"/>
            <path d="M10 12L12.5 14.5L17 9.5" fill="none" stroke="url(#g3d-emerald)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="19" y="11" width="5" height="2.4" rx="1.2" fill="#fff" opacity="0.85"/>
            <path d="M10 20L12.5 22.5L17 17.5" fill="none" stroke="url(#g3d-cyan)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="19" y="19" width="5" height="2.4" rx="1.2" fill="#fff" opacity="0.85"/>
        `,
        'video': `
            <rect x="4" y="8" width="18" height="16" rx="4" fill="url(#g3d-violet)"/>
            <path d="M22 12.5L28 9V23L22 19.5V12.5Z" fill="url(#g3d-cyan)"/>
            <path d="M11 12.5L16.5 16L11 19.5V12.5Z" fill="#fff" opacity="0.9"/>
        `,
        'github': `
            <circle cx="16" cy="16" r="12" fill="url(#g3d-dark)" stroke="url(#g3d-glass)" stroke-width="1.2"/>
            <path d="M16 8C11.6 8 8 11.6 8 16C8 19.5 10.3 22.5 13.5 23.6C13.9 23.7 14 23.4 14 23.2V21.5C11.8 22 11.3 20.5 11.3 20.5C10.9 19.6 10.4 19.3 10.4 19.3C9.7 18.8 10.5 18.8 10.5 18.8C11.3 18.9 11.7 19.6 11.7 19.6C12.4 20.8 13.6 20.5 14.1 20.3C14.2 19.8 14.4 19.4 14.6 19.2C12.8 19 10.9 18.3 10.9 15.2C10.9 14.3 11.2 13.6 11.8 13C11.7 12.8 11.4 11.9 11.9 10.7C11.9 10.7 12.6 10.5 14 11.5C14.6 11.3 15.3 11.2 16 11.2C16.7 11.2 17.4 11.3 18 11.5C19.4 10.5 20.1 10.7 20.1 10.7C20.6 11.9 20.3 12.8 20.2 13C20.8 13.6 21.1 14.3 21.1 15.2C21.1 18.3 19.2 19 17.4 19.2C17.7 19.5 18 20 18 20.8V23.2C18 23.4 18.1 23.7 18.5 23.6C21.7 22.5 24 19.5 24 16C24 11.6 20.4 8 16 8Z" fill="url(#g3d-cyan)"/>
        `,
        'check': `
            <circle cx="16" cy="16" r="11.5" fill="url(#g3d-emerald)"/>
            <path d="M10.5 16.2L14.2 19.8L21.5 12.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        `,
        'star': `
            <path d="M16 4L19.7 11.5L28 12.7L22 18.5L23.4 26.8L16 22.9L8.6 26.8L10 18.5L4 12.7L12.3 11.5L16 4Z" fill="url(#g3d-gold)"/>
            <path d="M16 4L19.7 11.5L16 16V4Z" fill="url(#g3d-glass)"/>
        `,
        'chart-bar': `
            <rect x="5" y="16" width="5.5" height="11" rx="2" fill="url(#g3d-pink)"/>
            <rect x="13.2" y="10" width="5.5" height="17" rx="2" fill="url(#g3d-violet)"/>
            <rect x="21.5" y="5" width="5.5" height="22" rx="2" fill="url(#g3d-cyan)"/>
        `,
        'external-link': `
            <rect x="5" y="9" width="18" height="18" rx="4" fill="url(#g3d-violet)"/>
            <path d="M15 17L26 6M26 6H19M26 6V13" fill="none" stroke="url(#g3d-cyan)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        `,
        'gears': `
            <circle cx="13" cy="19" r="7" fill="url(#g3d-violet)" stroke="url(#g3d-glass)" stroke-width="1.2"/>
            <circle cx="13" cy="19" r="2.6" fill="url(#g3d-dark)"/>
            <circle cx="21.5" cy="10.5" r="5.5" fill="url(#g3d-cyan)" stroke="url(#g3d-glass)" stroke-width="1.2"/>
            <circle cx="21.5" cy="10.5" r="2" fill="url(#g3d-dark)"/>
        `,
        'gem': `
            <polygon points="10,6 22,6 28,13 16,27 4,13" fill="url(#g3d-pink)"/>
            <polygon points="10,6 22,6 19,13 13,13" fill="url(#g3d-glass)"/>
            <polygon points="13,13 19,13 16,27" fill="url(#g3d-violet)" opacity="0.85"/>
        `,
        'deep-learning': `
            <line x1="7" y1="10" x2="16" y2="8" stroke="url(#g3d-glass)" stroke-width="1.6"/>
            <line x1="7" y1="10" x2="16" y2="16" stroke="url(#g3d-glass)" stroke-width="1.6"/>
            <line x1="7" y1="22" x2="16" y2="16" stroke="url(#g3d-glass)" stroke-width="1.6"/>
            <line x1="7" y1="22" x2="16" y2="24" stroke="url(#g3d-glass)" stroke-width="1.6"/>
            <line x1="16" y1="8" x2="25" y2="16" stroke="url(#g3d-glass)" stroke-width="1.6"/>
            <line x1="16" y1="16" x2="25" y2="16" stroke="url(#g3d-glass)" stroke-width="1.6"/>
            <line x1="16" y1="24" x2="25" y2="16" stroke="url(#g3d-glass)" stroke-width="1.6"/>
            <circle cx="7" cy="10" r="3" fill="url(#g3d-violet)"/>
            <circle cx="7" cy="22" r="3" fill="url(#g3d-violet)"/>
            <circle cx="16" cy="8" r="2.8" fill="url(#g3d-cyan)"/>
            <circle cx="16" cy="16" r="3" fill="url(#g3d-pink)"/>
            <circle cx="16" cy="24" r="2.8" fill="url(#g3d-cyan)"/>
            <circle cx="25" cy="16" r="3.4" fill="url(#g3d-emerald)"/>
        `,
        'server': `
            <rect x="5" y="5" width="22" height="9" rx="3" fill="url(#g3d-violet)"/>
            <rect x="5" y="17" width="22" height="9" rx="3" fill="url(#g3d-cyan)"/>
            <circle cx="10" cy="9.5" r="1.5" fill="url(#g3d-emerald)"/>
            <circle cx="10" cy="21.5" r="1.5" fill="url(#g3d-gold)"/>
            <rect x="15" y="8.5" width="8" height="2" rx="1" fill="#fff" opacity="0.7"/>
            <rect x="15" y="20.5" width="8" height="2" rx="1" fill="#fff" opacity="0.7"/>
        `,
        'database': `
            <ellipse cx="16" cy="23.5" rx="10" ry="4" fill="url(#g3d-violet)"/>
            <path d="M6 16V23.5C6 25.7 10.5 27.5 16 27.5C21.5 27.5 26 25.7 26 23.5V16H6Z" fill="url(#g3d-violet)"/>
            <path d="M6 9.5V16.5C6 18.7 10.5 20.5 16 20.5C21.5 20.5 26 18.7 26 16.5V9.5H6Z" fill="url(#g3d-cyan)"/>
            <ellipse cx="16" cy="9.5" rx="10" ry="4" fill="url(#g3d-glass)" stroke="#a5f3fc" stroke-width="0.8"/>
        `,
        'radar': `
            <polygon points="16,4 27,12 23,25 9,25 5,12" fill="url(#g3d-dark)" stroke="url(#g3d-cyan)" stroke-width="1.5"/>
            <polygon points="16,8 23,13.5 20,22 12,22 9,13.5" fill="url(#g3d-violet)" opacity="0.75"/>
            <circle cx="16" cy="16" r="2.2" fill="url(#g3d-pink)"/>
        `,
        'pie-chart': `
            <circle cx="16" cy="16" r="11" fill="url(#g3d-violet)"/>
            <path d="M16 16L16 5A11 11 0 0 1 27 16Z" fill="url(#g3d-cyan)"/>
            <path d="M16 16L27 16A11 11 0 0 1 19 26.6Z" fill="url(#g3d-pink)"/>
        `,
        'tags': `
            <path d="M5 14V7C5 5.9 5.9 5 7 5H14L26 17L17 26L5 14Z" fill="url(#g3d-violet)"/>
            <circle cx="10.5" cy="10.5" r="2.2" fill="url(#g3d-cyan)"/>
        `,
        'llm-chat': `
            <path d="M5 7C5 5.3 6.3 4 8 4H24C25.7 4 27 5.3 27 7V19C27 20.7 25.7 22 24 22H13L7 27V22H8C6.3 22 5 20.7 5 19V7Z" fill="url(#g3d-cyan)"/>
            <circle cx="11.5" cy="13" r="1.8" fill="#fff"/>
            <circle cx="16" cy="13" r="1.8" fill="#fff"/>
            <circle cx="20.5" cy="13" r="1.8" fill="#fff"/>
        `,
        'html5': `
            <path d="M6 5H26L24.2 24.5L16 27L7.8 24.5L6 5Z" fill="url(#g3d-orange)"/>
            <path d="M16 7.5V25L22.3 23.2L23.8 7.5H16Z" fill="url(#g3d-glass)"/>
            <path d="M11 11.5H21L20.7 14.5H14L14.2 17H20.5L20 22L16 23.2L12 22L11.7 19H14.5L14.7 20.3L16 20.7L17.3 20.3L17.5 18.8H11.5L11 11.5Z" fill="#fff"/>
        `,
        'css3': `
            <path d="M6 5H26L24.2 24.5L16 27L7.8 24.5L6 5Z" fill="url(#g3d-cyan)"/>
            <path d="M16 7.5V25L22.3 23.2L23.8 7.5H16Z" fill="url(#g3d-glass)"/>
            <path d="M11 11.5H21L20.7 14.5H14.5L14.7 16.8H20.5L20 22L16 23.2L12 22L11.7 19H14.5L14.7 20.3L16 20.7L17.3 20.3L17.5 19H12.2L11 11.5Z" fill="#fff"/>
        `,
        'mongodb': `
            <path d="M16 4C16 4 23 11 23 18C23 23 19.5 26 16 28C12.5 26 9 23 9 18C9 11 16 4 16 4Z" fill="url(#g3d-emerald)"/>
            <path d="M16 4V28C19.5 26 23 23 23 18C23 11 16 4 16 4Z" fill="url(#g3d-glass)"/>
        `,
        'postgres': `
            <rect x="6" y="6" width="20" height="20" rx="6" fill="url(#g3d-violet)"/>
            <ellipse cx="16" cy="14" rx="6" ry="5" fill="url(#g3d-cyan)"/>
            <circle cx="14" cy="13.5" r="1.2" fill="#fff"/>
            <circle cx="18" cy="13.5" r="1.2" fill="#fff"/>
            <path d="M16 17V24" stroke="url(#g3d-cyan)" stroke-width="2.5" stroke-linecap="round"/>
        `,
        'cloud': `
            <path d="M9.5 23H23C25.8 23 28 20.8 28 18C28 15.4 26 13.3 23.5 13C22.6 9.6 19.5 7 15.8 7C11.4 7 7.8 10.6 7.8 15C5.6 15.6 4 17.6 4 20C4 21.7 5.3 23 7 23H9.5Z" fill="url(#g3d-cyan)"/>
            <ellipse cx="14" cy="12" rx="4.5" ry="2" fill="url(#g3d-shine)"/>
        `,
        'chromadb': `
            <polygon points="16,4 27,10 16,16 5,10" fill="url(#g3d-cyan)"/>
            <polygon points="5,10 16,16 16,28 5,22" fill="url(#g3d-violet)"/>
            <polygon points="27,10 16,16 16,28 27,22" fill="url(#g3d-pink)"/>
        `,
        'crewai': `
            <circle cx="16" cy="10" r="4" fill="url(#g3d-cyan)"/>
            <circle cx="9" cy="21" r="3.5" fill="url(#g3d-violet)"/>
            <circle cx="23" cy="21" r="3.5" fill="url(#g3d-pink)"/>
            <line x1="16" y1="14" x2="9" y2="18" stroke="url(#g3d-glass)" stroke-width="2"/>
            <line x1="16" y1="14" x2="23" y2="18" stroke="url(#g3d-glass)" stroke-width="2"/>
        `,
        'whisper': `
            <rect x="12" y="4" width="8" height="14" rx="4" fill="url(#g3d-pink)"/>
            <path d="M8 14C8 18.4 11.6 22 16 22C20.4 22 24 18.4 24 14" fill="none" stroke="url(#g3d-cyan)" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="16" y1="22" x2="16" y2="27" stroke="url(#g3d-violet)" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="11" y1="27" x2="21" y2="27" stroke="url(#g3d-violet)" stroke-width="2.6" stroke-linecap="round"/>
        `,
        'gemini-vision': `
            <path d="M3.5 16C6.5 10 11 7.5 16 7.5C21 7.5 25.5 10 28.5 16C25.5 22 21 24.5 16 24.5C11 24.5 6.5 22 3.5 16Z" fill="url(#g3d-violet)"/>
            <circle cx="16" cy="16" r="5" fill="url(#g3d-cyan)"/>
            <circle cx="16" cy="16" r="2.2" fill="url(#g3d-dark)"/>
            <circle cx="14.7" cy="14.7" r="1" fill="#fff"/>
        `,
        'camera': `
            <rect x="4" y="9" width="24" height="17" rx="4" fill="url(#g3d-violet)"/>
            <path d="M11 9L12.8 6H19.2L21 9H11Z" fill="url(#g3d-cyan)"/>
            <circle cx="16" cy="17.5" r="5" fill="url(#g3d-dark)" stroke="url(#g3d-cyan)" stroke-width="1.5"/>
            <circle cx="14.5" cy="16" r="1.4" fill="#fff" opacity="0.8"/>
        `,
        'ai-spark': `
            <path d="M16 3.5L19 12.5L28 15.5L19 18.5L16 27.5L13 18.5L4 15.5L13 12.5L16 3.5Z" fill="url(#g3d-cyan)"/>
            <circle cx="24.5" cy="7.5" r="2.2" fill="url(#g3d-pink)"/>
            <circle cx="7.5" cy="23.5" r="1.8" fill="url(#g3d-violet)"/>
        `,
        'university': `
            <path d="M4 11L16 5L28 11H4Z" fill="url(#g3d-cyan)"/>
            <rect x="6" y="13" width="3.5" height="11" rx="1" fill="url(#g3d-violet)"/>
            <rect x="14.2" y="13" width="3.5" height="11" rx="1" fill="url(#g3d-violet)"/>
            <rect x="22.5" y="13" width="3.5" height="11" rx="1" fill="url(#g3d-violet)"/>
            <rect x="4" y="24" width="24" height="3.5" rx="1.5" fill="url(#g3d-pink)"/>
        `,
        'school': `
            <path d="M5 13L16 6L27 13V26H5V13Z" fill="url(#g3d-violet)"/>
            <path d="M3 13L16 5L29 13" fill="none" stroke="url(#g3d-cyan)" stroke-width="2.4" stroke-linecap="round"/>
            <rect x="13" y="18" width="6" height="8" rx="1.5" fill="url(#g3d-gold)"/>
            <circle cx="16" cy="12.5" r="2" fill="#fff" opacity="0.9"/>
        `,
        'zoom': `
            <circle cx="14" cy="14" r="8.5" fill="url(#g3d-cyan)" stroke="url(#g3d-glass)" stroke-width="1.2"/>
            <circle cx="14" cy="14" r="5" fill="url(#g3d-dark)"/>
            <path d="M14 11.5V16.5M11.5 14H16.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
            <line x1="20.5" y1="20.5" x2="27" y2="27" stroke="url(#g3d-violet)" stroke-width="3.5" stroke-linecap="round"/>
        `,
        'phone': `
            <path d="M7.5 5.5C6.4 5.5 5.5 6.4 5.5 7.5C5.5 18 14 26.5 24.5 26.5C25.6 26.5 26.5 25.6 26.5 24.5V20.5C26.5 19.6 25.9 18.8 25 18.6L21 17.7C20.2 17.5 19.4 17.8 18.9 18.5L17.5 20.3C14.7 18.9 12.6 16.8 11.2 14L13 12.6C13.7 12.1 14 11.3 13.8 10.5L12.9 6.5C12.7 5.6 11.9 5.5 11 5.5H7.5Z" fill="url(#g3d-emerald)"/>
        `,
        'linkedin': `
            <rect x="4" y="4" width="24" height="24" rx="6" fill="url(#g3d-cyan)"/>
            <circle cx="10.5" cy="10.5" r="2" fill="#fff"/>
            <rect x="8.8" y="14" width="3.4" height="9" rx="1" fill="#fff"/>
            <path d="M15 14H18.2V15.4C18.8 14.5 19.9 13.8 21.2 13.8C23.6 13.8 24.5 15.3 24.5 17.8V23H21.1V18.3C21.1 17.1 20.7 16.4 19.7 16.4C18.7 16.4 18.2 17.1 18.2 18.3V23H15V14Z" fill="#fff"/>
        `,
        'globe': `
            <circle cx="16" cy="16" r="11.5" fill="url(#g3d-cyan)"/>
            <ellipse cx="16" cy="16" rx="5.5" ry="11.5" fill="none" stroke="url(#g3d-glass)" stroke-width="1.5"/>
            <line x1="4.5" y1="16" x2="27.5" y2="16" stroke="url(#g3d-glass)" stroke-width="1.5"/>
            <path d="M7 10.5H25M7 21.5H25" stroke="url(#g3d-glass)" stroke-width="1.2"/>
            <ellipse cx="12" cy="10" rx="3.5" ry="2" fill="url(#g3d-shine)"/>
        `
    };

    function render3DIcons() {
        injectSharedDefs();
        const nodes = document.querySelectorAll('.icon-3d[data-icon]');
        nodes.forEach((el) => {
            const name = el.getAttribute('data-icon');
            const body = ICONS[name] || ICONS['ai-spark'];
            const svg = document.createElementNS(SVG_NS, 'svg');
            svg.setAttribute('viewBox', '0 0 32 32');
            svg.setAttribute('class', 'icon-3d-svg');
            svg.setAttribute('aria-hidden', 'true');
            svg.innerHTML = `<g filter="url(#f3d-shadow)">${body}</g>`;
            el.innerHTML = '';
            el.appendChild(svg);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render3DIcons);
    } else {
        render3DIcons();
    }
})();
