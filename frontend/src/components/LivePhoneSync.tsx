'use client';

import { useEffect } from 'react';
import { STORE_INFO } from '@/data/mockData';

const SITE_API_URL =
  'https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-chandigarh';

function normalizeIndianDigits(raw: unknown): string | null {
  if (typeof raw !== 'string' && typeof raw !== 'number') return null;
  const digits = String(raw).replace(/\D/g, '');
  if (!digits) return null;
  if (digits.length === 10) return `91${digits}`;
  if (digits.length >= 11) return digits;
  return null;
}

function extractPhoneFromPayload(payload: Record<string, unknown>): {
  whatsapp: string | null;
  phone: string | null;
} {
  const nested =
    (payload.site as Record<string, unknown> | undefined) ||
    (payload.data as Record<string, unknown> | undefined) ||
    payload;

  const whatsapp =
    normalizeIndianDigits(nested.whatsapp) ||
    normalizeIndianDigits(nested.whatsappNumber) ||
    normalizeIndianDigits(nested.whatsapp_number) ||
    normalizeIndianDigits(nested.wa_number) ||
    normalizeIndianDigits(nested.phone) ||
    normalizeIndianDigits(nested.phoneNumber) ||
    normalizeIndianDigits(nested.phone_number) ||
    normalizeIndianDigits(nested.number);

  const phone =
    normalizeIndianDigits(nested.phone) ||
    normalizeIndianDigits(nested.phoneNumber) ||
    normalizeIndianDigits(nested.phone_number) ||
    normalizeIndianDigits(nested.number) ||
    whatsapp;

  return { whatsapp, phone };
}

function formatDisplayPhone(digits: string): string {
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export default function LivePhoneSync() {
  useEffect(() => {
    let activeWhatsapp = STORE_INFO.whatsapp;
    let activePhone = STORE_INFO.whatsapp;
    let observer: MutationObserver | null = null;
    let cancelled = false;

    const applyPhoneToDom = () => {
      if (typeof document === 'undefined') return;

      (window as unknown as { __LIVE_WHATSAPP_NUMBER__?: string }).__LIVE_WHATSAPP_NUMBER__ =
        activeWhatsapp;

      // 1. Update all wa.me links across Server & Client Components
      document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((anchor) => {
        const href = anchor.getAttribute('href');
        if (!href) return;
        const updated = href.replace(/wa\.me\/\d+/i, `wa.me/${activeWhatsapp}`);
        if (updated !== href) {
          anchor.setAttribute('href', updated);
        }
      });

      // 2. Update any [data-whatsapp-link] elements
      document.querySelectorAll<HTMLAnchorElement>('[data-whatsapp-link]').forEach((anchor) => {
        const customText = anchor.getAttribute('data-whatsapp-text');
        const targetHref = customText
          ? `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(customText)}`
          : `https://wa.me/${activeWhatsapp}`;
        if (anchor.getAttribute('href') !== targetHref) {
          anchor.setAttribute('href', targetHref);
        }
      });

      // 3. Update any tel: links and [data-phone-link]
      document.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"], [data-phone-link]').forEach((anchor) => {
        const targetHref = `tel:+${activePhone}`;
        if (anchor.getAttribute('href') !== targetHref) {
          anchor.setAttribute('href', targetHref);
        }
        if (anchor.hasAttribute('data-phone-text')) {
          anchor.textContent = formatDisplayPhone(activePhone);
        }
      });

      // 4. Update any [data-phone] text nodes
      document.querySelectorAll<HTMLElement>('[data-phone]').forEach((el) => {
        el.textContent = formatDisplayPhone(activePhone);
      });
    };

    const fetchLiveNumber = async () => {
      try {
        const res = await fetch(SITE_API_URL, { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as Record<string, unknown>;
        if (cancelled || !data) return;

        const extracted = extractPhoneFromPayload(data);
        if (extracted.whatsapp) activeWhatsapp = extracted.whatsapp;
        if (extracted.phone) activePhone = extracted.phone;

        applyPhoneToDom();
      } catch {
        // Silently keep fallback STORE_INFO.whatsapp if network fails
      }
    };

    applyPhoneToDom();
    fetchLiveNumber();

    observer = new MutationObserver(() => {
      applyPhoneToDom();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  return null;
}
