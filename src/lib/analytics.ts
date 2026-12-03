// Google Analytics 4 utilities

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

// Initialize Google Analytics
export const initGA = () => {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || window.gtag) return;

  // Load gtag.js
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
  });
};

// Track page views
export const trackPageView = (url: string) => {
  if (!GA_MEASUREMENT_ID || !window.gtag) return;
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: url,
  });
};

// Track custom events
interface EventParams {
  category?: string;
  label?: string;
  value?: number;
  [key: string]: unknown;
}

export const trackEvent = (
  action: string,
  params?: EventParams
) => {
  if (!GA_MEASUREMENT_ID || !window.gtag) return;
  window.gtag('event', action, params);
};

// Predefined event trackers
export const analytics = {
  // CTA Button clicks
  trackCTAClick: (buttonName: string, location: string) => {
    trackEvent('cta_click', {
      category: 'engagement',
      label: buttonName,
      location,
    });
  },

  // Contact form submission
  trackFormSubmit: (formName: string, success: boolean) => {
    trackEvent(success ? 'form_submit_success' : 'form_submit_error', {
      category: 'conversion',
      label: formName,
    });
  },

  // Portfolio/Client logo clicks
  trackClientClick: (clientName: string) => {
    trackEvent('client_portfolio_view', {
      category: 'engagement',
      label: clientName,
    });
  },

  // Language switch
  trackLanguageSwitch: (from: string, to: string) => {
    trackEvent('language_change', {
      category: 'engagement',
      from_language: from,
      to_language: to,
    });
  },

  // Theme toggle
  trackThemeToggle: (theme: string) => {
    trackEvent('theme_change', {
      category: 'engagement',
      label: theme,
    });
  },

  // Scroll depth
  trackScrollDepth: (depth: number) => {
    trackEvent('scroll_depth', {
      category: 'engagement',
      value: depth,
    });
  },

  // Social media clicks
  trackSocialClick: (platform: string) => {
    trackEvent('social_media_click', {
      category: 'engagement',
      label: platform,
    });
  },
};
