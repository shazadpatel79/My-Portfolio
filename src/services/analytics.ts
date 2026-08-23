import { GA4EventRecord } from '../types';

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

class AnalyticsService {
  private measurementId: string = 'G-SP2026MKTG';
  private events: GA4EventRecord[] = [];
  private listeners: ((events: GA4EventRecord[]) => void)[] = [];
  private isInitialized: boolean = false;
  private activeUsers: number = 1;

  constructor() {
    if (typeof window !== 'undefined') {
      const savedId = localStorage.getItem('shazad_portfolio_ga4_id');
      if (savedId) {
        this.measurementId = savedId;
      }
      this.initGA4Script(this.measurementId);
      this.trackPageView('Home | Shazad Patel Portfolio', '/#home');
    }
  }

  public getMeasurementId(): string {
    return this.measurementId;
  }

  public setMeasurementId(newId: string): void {
    if (!newId || newId.trim() === '') return;
    this.measurementId = newId.trim();
    localStorage.setItem('shazad_portfolio_ga4_id', this.measurementId);
    this.initGA4Script(this.measurementId);
    this.notifyListeners();
  }

  private initGA4Script(id: string) {
    if (typeof window === 'undefined') return;

    const existingScript = document.getElementById('ga4-script');
    if (existingScript) {
      existingScript.remove();
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    };

    window.gtag('js', new Date());
    window.gtag('config', id, {
      send_page_view: true,
      cookie_flags: 'SameSite=None;Secure',
    });

    const script = document.createElement('script');
    script.id = 'ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(script);

    this.isInitialized = true;
  }

  public trackEvent(
    eventName: GA4EventRecord['eventName'],
    parameters: Record<string, string | number | boolean> = {},
    isConversion: boolean = false
  ): GA4EventRecord {
    const record: GA4EventRecord = {
      id: 'evt_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now(),
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      eventName,
      parameters: {
        ...parameters,
        page_location: typeof window !== 'undefined' ? window.location.href : '',
        timestamp_epoch: Date.now(),
      },
      isConversion,
    };

    this.events.unshift(record);
    if (this.events.length > 100) {
      this.events.pop();
    }

    if (typeof window !== 'undefined' && window.gtag) {
      try {
        window.gtag('event', eventName, parameters);
      } catch (err) {
        console.warn('GA4 dispatch warning:', err);
      }
    }

    this.notifyListeners();
    return record;
  }

  // Pre-configured GA4 Events
  public trackPageView(pageTitle: string, pagePath: string) {
    return this.trackEvent('page_view', {
      page_title: pageTitle,
      page_path: pagePath,
    }, false);
  }

  public trackProjectView(projectId: string, projectTitle?: string, category?: string) {
    return this.trackEvent('project_view', {
      project_id: projectId,
      project_name: projectTitle || projectId,
      project_category: category || 'Portfolio',
      interaction_type: 'case_study_modal_open',
    }, true);
  }

  public trackResumeDownload(fileName: string = 'Shazad_Patel_Digital_Marketing_Resume.pdf') {
    return this.trackEvent('resume_download', {
      file_name: fileName,
      file_extension: 'pdf',
      download_trigger: 'portfolio_resume_button',
    }, true);
  }

  public trackContactFormSubmit(senderName: string, subject: string, extraParams?: Record<string, any>) {
    return this.trackEvent('contact_form_submit', {
      form_id: 'portfolio_contact_form',
      sender_name: senderName,
      inquiry_subject: subject,
      status: 'success',
      ...(extraParams || {}),
    }, true);
  }

  public trackContactSubmit(params: { sender_name: string; subject: string; message_length?: number }) {
    return this.trackContactFormSubmit(params.sender_name, params.subject, params);
  }

  public trackSocialLinkClick(platform: string, url?: string) {
    return this.trackEvent('social_link_click', {
      platform,
      outbound_url: url || '',
      outbound: true,
    }, false);
  }

  public trackSocialClick(platform: string, url?: string) {
    return this.trackSocialLinkClick(platform, url);
  }

  public trackEmailClick(email: string = 'shazadpatel79@gmail.com') {
    return this.trackEvent('email_click', {
      email_address: email,
      action: 'mailto_trigger',
    }, false);
  }

  public trackCustomEvent(name: string, parameters: Record<string, any> = {}) {
    return this.trackEvent(name as any, parameters, false);
  }

  public getEvents(): GA4EventRecord[] {
    return [...this.events];
  }

  public getConversionCount(): number {
    return this.events.filter(e => e.isConversion).length;
  }

  public getEventCountByName(name: string): number {
    return this.events.filter(e => e.eventName === name).length;
  }

  public subscribe(listener: (events: GA4EventRecord[]) => void) {
    this.listeners.push(listener);
    listener(this.getEvents());
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    const snapshot = this.getEvents();
    this.listeners.forEach(l => l(snapshot));
  }

  public clearEvents(): void {
    this.events = [];
    this.notifyListeners();
  }

  public getLiveMetrics() {
    return {
      activeUsers: this.activeUsers,
      totalEvents: this.events.length,
      conversions: this.getConversionCount(),
      pageViews: this.getEventCountByName('page_view'),
      projectViews: this.getEventCountByName('project_view'),
      resumeDownloads: this.getEventCountByName('resume_download'),
      contactSubmissions: this.getEventCountByName('contact_form_submit'),
      socialClicks: this.getEventCountByName('social_link_click'),
      emailClicks: this.getEventCountByName('email_click'),
      measurementId: this.measurementId,
    };
  }
}

export const analytics = new AnalyticsService();
