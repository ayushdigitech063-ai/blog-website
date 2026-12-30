import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { siteData } from '../../data/site';
import { getPublicSiteInfo } from '../../services/siteInfoService';

export default function WhatsAppButton() {
  const [phone, setPhone] = useState(siteData.contact.phone);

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
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5d] hover:shadow-xl"
    >
      <span
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/60 motion-reduce:animate-none"
        aria-hidden="true"
      />
      <FaWhatsapp
        className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12"
        aria-hidden="true"
      />
    </a>
  );
}
