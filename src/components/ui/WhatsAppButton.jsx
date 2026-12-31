import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { siteData } from '../../data/site';
import { getPublicSiteInfo } from '../../services/siteInfoService';

export default function WhatsAppButton() {
  const [phone, setPhone] = useState(siteData.contact.phone);
  const [inputFocused, setInputFocused] = useState(false);

  useEffect(() => {
    const onFocusIn = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        setInputFocused(true);
      }
    };
    const onFocusOut = () => setInputFocused(false);
    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  useEffect(() => {
    let active = true;
    getPublicSiteInfo()
      .then((info) => {
        const livePhone = info?.phoneNumbers?.[0];
        if (active && livePhone) {
          setPhone(livePhone);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return null;

  return (
    <a
      href={`https://wa.me/${digits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5d] hover:shadow-xl sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 ${
        inputFocused ? 'pointer-events-none opacity-0 md:pointer-events-auto md:opacity-100' : ''
      }`}
    >
      <span
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/60 motion-reduce:animate-none"
        aria-hidden="true"
      />
      <FaWhatsapp
        className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12 sm:h-7 sm:w-7"
        aria-hidden="true"
      />
    </a>
  );
}
