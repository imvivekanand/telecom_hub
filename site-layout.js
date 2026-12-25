/**
 * ============================================================================
 * TELECOM HUB — SHARED NAVIGATION BAR, FOOTER & SITE CONFIGURATION
 * File: site-layout.js
 * ----------------------------------------------------------------------------
 * Include this single file on EVERY webpage to guarantee:
 *   1. One identical Main Navigation Bar across the entire website.
 *   2. One identical Footer ("Designed and developed by Vivek Anand.") everywhere.
 *   3. Automatic active-page highlighting for Home, Telecom Tools, and Learning.
 *   4. Effortless updates: add a new tool or learning item in TELECOM_SITE_CONFIG
 *      below once, and it automatically appears in the Home Page AND Navbar!
 * ============================================================================
 */
(() => {
  'use strict';

  /* ==========================================================================
   * 1. CENTRAL SITE CONFIGURATION (EDIT THIS SECTION TO ADD NEW CONTENT)
   * ========================================================================== */
  const TELECOM_SITE_CONFIG = {
    brandName: 'My Telecom Hub',
    tagline: 'Telecom Tools & Learning',
    footerSubtitle: 'Telecom Tools & Learning Portal',
    copyrightYear: '2026',
    authorName: 'Vivek Anand',
    homeHref: 'index.html',

    /**
     * ---------------- TELECOM TOOLS ----------------
     * To add a new tool webpage to your website:
     *   1. Save your new HTML file in the same folder (e.g., my-new-tool.html).
     *   2. Copy one object below and paste it at the bottom of this `tools` array.
     *   3. Include `#shared-navbar`, `#shared-footer`, and `<script src="site-layout.js"></script>`
     *      in your new HTML file.
     *
     * Available `accent` values: 'red' | 'amber' | 'indigo' | 'emerald'
     * Available `icon` values:   'chart' | 'table' | 'bolt'
     */
    tools: [
      {
        id: 'in-network-slide',
        title: 'IN Network Utilization Slide Generator',
        navLabel: 'IN Network Slide Generator',
        href: 'IN_Network_Utilization_Slide_Generator.html',
        category: 'IN Analytics',
        status: 'Active',
        accent: 'red',
        icon: 'chart',
        description:
          'Upload 5 Excel reports (SDP, CCN, CCN CPU, OCC, AIR), filter by Date & Circle, and export 16:9 PowerPoint-ready slides or individual high-DPI charts.',
        tags: ['SDP / CCN / OCC / AIR', 'PowerPoint PNG/JPG', '5-Sheet Parser'],
      },
      {
        id: 'cab-activity-report',
        title: 'CAB Activity Report Generator',
        navLabel: 'CAB Activity Report',
        href: 'cab-activity-report.html',
        category: 'Change Operations',
        status: 'Active',
        accent: 'amber',
        icon: 'table',
        description:
          'Convert Excel CAB sheets into circle color-coded PNG tables and formatted text summaries with multi-select Domain, Circle, and Status filters.',
        tags: ['Excel to PNG & Text', 'Multi-Select Filters', 'Live Data Editor'],
      },
      {
        id: 'cause-code-ai-decoder',
        title: 'Telecom Cause & Error Code AI Decoder',
        navLabel: 'Cause Code AI Decoder',
        href: 'telecom-cause-code-decoder.html',
        category: 'AI Diagnostics',
        status: 'Active',
        accent: 'indigo',
        icon: 'bolt',
        description:
          'Decode 3GPP, IETF, ITU-T, and Ericsson cause codes across PACO, IMS, IN/OCS, MPBN, and CS/RAN using an offline verified library, multi-layer trace correlation, and AI Deep Dive.',
        tags: ['3GPP / IETF / Q.850', 'Raw Trace Correlation', 'Built-in AI + DB'],
      },
      {
        id: 'kpi-analysis-ai',
        title: 'Telecom KPI Analysis & Troubleshooting AI',
        navLabel: 'KPI Analysis AI',
        href: 'telecom-kpi-analyzer.html',
        category: 'AI KPI Analytics',
        status: 'Active',
        accent: 'emerald',
        icon: 'chart',
        description:
          'Analyze 3GPP, GSMA, IETF, and ITU-T telecom KPIs across PACO, IMS, IN/OCS, MPBN, and RAN/CS with formulas, thresholds, counter checks, and AI degradation triage.',
        tags: ['3GPP / GSMA KPIs', 'Degradation Triage', 'Built-in AI + DB'],
      },
      /* --- EXAMPLE TEMPLATE: Uncomment and customize to add a new tool ---
      {
        id: 'kpi-health-tracker',
        title: 'Core KPI Health Tracker',
        navLabel: 'Core KPI Tracker',
        href: 'core-kpi-tracker.html',
        category: 'Core Monitoring',
        status: 'Active',
        accent: 'indigo',
        icon: 'bolt',
        description:
          'Track daily telecom KPIs, threshold breaches, and circle trends directly from Excel exports.',
        tags: ['KPI Trends', 'Excel Parser', 'Auto Summary'],
      },
      */
    ],

    /**
     * ---------------- TELECOM LEARNING ----------------
     * Leave this array empty (`[]`) to display "Data will be added soon."
     * When you are ready to add Telecom Learning articles/pages, uncomment
     * the template below and add your entries here.
     */
    learning: [
      /* --- EXAMPLE TEMPLATE: Uncomment when ready to publish learning content ---
      {
        title: 'IN Core Architecture: SDP, CCN, OCC & AIR',
        href: 'learning-in-architecture.html',
        category: 'IN Core',
        type: 'Guide',
        description:
          'End-to-end overview of Intelligent Network nodes, call flows, and BHCA utilization thresholds.',
      },
      */
    ],
  };

  /* ==========================================================================
   * 2. UTILITY HELPERS
   * ========================================================================== */

  /** Escapes HTML special characters to safely inject config values into DOM */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Normalizes a path or href to its lowercase filename (defaults to index.html) */
  function normalizePageName(pathOrHref) {
    if (!pathOrHref) return 'index.html';
    const clean = String(pathOrHref).split('#')[0].split('?')[0].trim();
    if (!clean || clean === '/' || clean.endsWith('/')) return 'index.html';
    const parts = clean.split('/');
    const file = parts[parts.length - 1].toLowerCase();
    return file || 'index.html';
  }

  /** Determines the current active webpage filename reliably */
  function getCurrentPage() {
    const headerEl = document.getElementById('shared-navbar');
    const explicitPage = headerEl ? headerEl.getAttribute('data-current-page') : '';
    if (explicitPage && explicitPage.trim()) {
      return normalizePageName(explicitPage);
    }
    return normalizePageName(window.location.pathname);
  }

  /* ==========================================================================
   * 3. SHARED NAVIGATION BAR RENDERER
   * ========================================================================== */

  /** Builds and mounts the identical site-wide Main Navigation Bar */
  function renderNavbar() {
    let headerEl = document.getElementById('shared-navbar');
    if (!headerEl) {
      headerEl = document.createElement('header');
      headerEl.id = 'shared-navbar';
      document.body.insertBefore(headerEl, document.body.firstChild);
    }

    const currentPage = getCurrentPage();
    const tools = TELECOM_SITE_CONFIG.tools || [];
    const learning = TELECOM_SITE_CONFIG.learning || [];

    const isHomePage = currentPage === normalizePageName(TELECOM_SITE_CONFIG.homeHref);
    const isToolPage = tools.some((t) => normalizePageName(t.href) === currentPage);
    const isLearningPage = learning.some((l) => normalizePageName(l.href) === currentPage);

    const activeBtnClass = 'bg-red-600 text-white shadow-sm';
    const inactiveBtnClass = 'text-slate-300 hover:text-white hover:bg-slate-800';

    // Ensure sticky dark navbar shell classes are always consistent on every page
    headerEl.className =
      'sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md text-white border-b border-slate-800 shadow-md';

    // Desktop dropdown items for all tools
    const desktopToolItemsHtml = tools
      .map((tool) => {
        const activeTool = normalizePageName(tool.href) === currentPage;
        return `
          <a href="${escapeHtml(tool.href)}" ${activeTool ? 'aria-current="page"' : ''}
            class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition ${
              activeTool
                ? 'bg-red-600/20 border border-red-500/40 text-white'
                : 'hover:bg-slate-800 text-slate-100'
            }">
            <span class="min-w-0">
              <span class="block text-xs font-bold truncate ${activeTool ? 'text-red-300' : 'text-slate-100'}">${escapeHtml(tool.title)}</span>
              <span class="block text-[11px] text-slate-400 truncate">${escapeHtml(tool.category || 'Telecom Tool')}</span>
            </span>
            ${
              activeTool
                ? '<span class="w-2 h-2 rounded-full bg-red-500 shrink-0" title="Current Page"></span>'
                : ''
            }
          </a>`;
      })
      .join('');

    // Mobile drawer items for all tools
    const mobileToolItemsHtml = tools
      .map((tool) => {
        const activeTool = normalizePageName(tool.href) === currentPage;
        return `
          <a href="${escapeHtml(tool.href)}" ${activeTool ? 'aria-current="page"' : ''}
            class="block pl-6 pr-3.5 py-2 rounded-xl text-sm transition ${
              activeTool
                ? 'bg-red-600 text-white font-semibold'
                : 'font-medium text-slate-300 hover:text-white hover:bg-slate-800'
            }">
            ${escapeHtml(tool.navLabel || tool.title)}
          </a>`;
      })
      .join('');

    const homeHref = escapeHtml(TELECOM_SITE_CONFIG.homeHref);
    const toolsSectionHref = isHomePage ? '#telecom-tools' : `${homeHref}#telecom-tools`;
    const learningSectionHref = isHomePage ? '#telecom-learning' : `${homeHref}#telecom-learning`;

    headerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="h-16 flex items-center justify-between gap-4">
          <!-- Brand Logo -->
          <a href="${homeHref}" class="flex items-center gap-3 group shrink-0">
            <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 to-indigo-600 text-white flex items-center justify-center shadow-sm ring-1 ring-white/15 group-hover:scale-105 transition">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
              </svg>
            </div>
            <div>
              <span class="block text-base font-extrabold tracking-tight text-white leading-none">${escapeHtml(TELECOM_SITE_CONFIG.brandName)}</span>
              <span class="block text-[11px] text-slate-400 font-medium mt-0.5">${escapeHtml(TELECOM_SITE_CONFIG.tagline)}</span>
            </div>
          </a>

          <!-- Desktop Main Navigation Links -->
          <nav aria-label="Main Navigation" class="hidden md:flex items-center gap-1.5">
            <a href="${homeHref}" ${isHomePage ? 'aria-current="page"' : ''}
              class="px-3.5 py-2 rounded-xl text-sm font-semibold transition ${isHomePage ? activeBtnClass : inactiveBtnClass}">
              Home
            </a>

            <!-- Telecom Tools Dropdown -->
            <div class="relative" id="sharedNavToolsWrap">
              <button id="sharedNavToolsBtn" type="button" aria-haspopup="true" aria-expanded="false"
                class="px-3.5 py-2 rounded-xl text-sm font-semibold transition inline-flex items-center gap-1.5 cursor-pointer ${isToolPage ? activeBtnClass : inactiveBtnClass}">
                <span>Telecom Tools</span>
                <svg id="sharedNavToolsChevron" class="w-3.5 h-3.5 transition-transform" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              <div id="sharedNavToolsMenu" class="hidden absolute right-0 md:left-0 mt-2 w-72 rounded-2xl bg-slate-900 border border-slate-700/90 shadow-2xl p-2 z-50">
                <a href="${toolsSectionHref}" class="block px-3 py-2 rounded-xl hover:bg-slate-800 transition border-b border-slate-800 mb-1">
                  <span class="block text-xs font-bold text-white">All Telecom Tools</span>
                  <span class="block text-[11px] text-slate-400">Browse all tools on Home Page</span>
                </a>
                <div class="space-y-1">
                  ${desktopToolItemsHtml}
                </div>
              </div>
            </div>

            <a href="${learningSectionHref}" ${isLearningPage ? 'aria-current="page"' : ''}
              class="px-3.5 py-2 rounded-xl text-sm font-semibold transition ${isLearningPage ? activeBtnClass : inactiveBtnClass}">
              Telecom Learning
            </a>
          </nav>

          <!-- Mobile Hamburger Button -->
          <button id="sharedNavMobileBtn" type="button" aria-label="Toggle Navigation Menu" aria-expanded="false"
            class="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        <!-- Mobile Navigation Drawer -->
        <nav id="sharedNavMobileMenu" aria-label="Mobile Navigation" class="hidden md:hidden pb-4 pt-2 border-t border-slate-800 space-y-1">
          <a href="${homeHref}" ${isHomePage ? 'aria-current="page"' : ''}
            class="block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${isHomePage ? activeBtnClass : inactiveBtnClass}">
            Home
          </a>

          <div class="px-3.5 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Telecom Tools
          </div>
          <a href="${toolsSectionHref}" class="shared-mobile-close block px-3.5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition">
            All Tools Directory
          </a>
          <div class="space-y-1">
            ${mobileToolItemsHtml}
          </div>

          <div class="px-3.5 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Knowledge Base
          </div>
          <a href="${learningSectionHref}" class="shared-mobile-close block px-3.5 py-2 rounded-xl text-sm font-medium transition ${
            isLearningPage ? activeBtnClass : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }">
            Telecom Learning
          </a>
        </nav>
      </div>
    `;

    bindNavbarInteractions();
  }

  /** Attaches dropdown, outside-click, Escape key, and mobile drawer interactions */
  function bindNavbarInteractions() {
    const toolsBtn = document.getElementById('sharedNavToolsBtn');
    const toolsMenu = document.getElementById('sharedNavToolsMenu');
    const toolsChevron = document.getElementById('sharedNavToolsChevron');
    const mobileBtn = document.getElementById('sharedNavMobileBtn');
    const mobileMenu = document.getElementById('sharedNavMobileMenu');

    const closeDropdown = () => {
      if (!toolsMenu || !toolsBtn) return;
      toolsMenu.classList.add('hidden');
      toolsBtn.setAttribute('aria-expanded', 'false');
      if (toolsChevron) toolsChevron.classList.remove('rotate-180');
    };

    if (toolsBtn && toolsMenu) {
      toolsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isNowHidden = toolsMenu.classList.toggle('hidden');
        toolsBtn.setAttribute('aria-expanded', String(!isNowHidden));
        if (toolsChevron) toolsChevron.classList.toggle('rotate-180', !isNowHidden);
      });
    }

    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        const isNowHidden = mobileMenu.classList.toggle('hidden');
        mobileBtn.setAttribute('aria-expanded', String(!isNowHidden));
      });

      mobileMenu.querySelectorAll('.shared-mobile-close').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Bind global click & Escape listeners once across the document
    if (!document.documentElement.dataset.sharedNavBound) {
      document.documentElement.dataset.sharedNavBound = 'true';

      document.addEventListener('click', (e) => {
        if (!e.target.closest('#sharedNavToolsWrap')) {
          const menu = document.getElementById('sharedNavToolsMenu');
          const btn = document.getElementById('sharedNavToolsBtn');
          const chev = document.getElementById('sharedNavToolsChevron');
          if (menu) menu.classList.add('hidden');
          if (btn) btn.setAttribute('aria-expanded', 'false');
          if (chev) chev.classList.remove('rotate-180');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeDropdown();
          const mMenu = document.getElementById('sharedNavMobileMenu');
          const mBtn = document.getElementById('sharedNavMobileBtn');
          if (mMenu) mMenu.classList.add('hidden');
          if (mBtn) mBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  /* ==========================================================================
   * 4. SHARED FOOTER RENDERER
   * ========================================================================== */

  /** Builds and mounts the identical site-wide Footer across every webpage */
  function renderFooter() {
    let footerEl = document.getElementById('shared-footer');
    if (!footerEl) {
      footerEl = document.createElement('footer');
      footerEl.id = 'shared-footer';
      document.body.appendChild(footerEl);
    }

    const currentPage = getCurrentPage();
    const homeHref = escapeHtml(TELECOM_SITE_CONFIG.homeHref);
    const isHomePage = currentPage === normalizePageName(TELECOM_SITE_CONFIG.homeHref);
    const toolsHref = isHomePage ? '#telecom-tools' : `${homeHref}#telecom-tools`;
    const learningHref = isHomePage ? '#telecom-learning' : `${homeHref}#telecom-learning`;

    footerEl.className = 'mt-auto bg-white border-t border-slate-200';
    footerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div class="flex items-center gap-2">
          <span class="font-bold text-slate-900">${escapeHtml(TELECOM_SITE_CONFIG.brandName)}</span>
          <span class="text-slate-300">&bull;</span>
          <span>${escapeHtml(TELECOM_SITE_CONFIG.footerSubtitle)}</span>
        </div>

        <div class="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1.5">
          <a href="${homeHref}" class="hover:text-slate-900 font-medium transition">Home</a>
          <a href="${toolsHref}" class="hover:text-slate-900 font-medium transition">Telecom Tools</a>
          <a href="${learningHref}" class="hover:text-slate-900 font-medium transition">Telecom Learning</a>
          <span class="hidden sm:inline text-slate-300">|</span>
          <span class="font-semibold text-slate-700">
            &copy; ${escapeHtml(TELECOM_SITE_CONFIG.copyrightYear)} &middot; Designed and developed by <span class="text-red-600 font-bold">${escapeHtml(TELECOM_SITE_CONFIG.authorName)}</span>.
          </span>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
   * 5. BOOTSTRAP & PUBLIC API EXPORT
   * ========================================================================== */

  /** Mounts both the shared navbar and shared footer safely */
  function initSharedLayout() {
    try {
      renderNavbar();
      renderFooter();
    } catch (err) {
      console.error('TelecomSiteShell layout error:', err);
    }
  }

  // Expose config and shell globally immediately so page scripts (like index.html) can read them
  window.TELECOM_SITE_CONFIG = TELECOM_SITE_CONFIG;
  window.TelecomSiteShell = {
    version: '1.0.0',
    config: TELECOM_SITE_CONFIG,
    getCurrentPage,
    renderNavbar,
    renderFooter,
    init: initSharedLayout,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSharedLayout);
  } else {
    initSharedLayout();
  }
})();
