export const siteData = {
  brand: {
    name: 'BlogSphere',
    tagline: 'Publish, Read & Grow',
  },
  contact: {
    phone: '+91-8769668455 - Sales & Marketing Team',
    email: 'info@performancemarketing4u.com',
    address: '420 Editorial Ave, San Francisco, CA',
  },
  socials: [
    { name: 'LinkedIn', href: '#linkedin', icon: 'linkedin' },
    { name: 'X', href: '#x', icon: 'x' },
    { name: 'Facebook', href: '#facebook', icon: 'facebook' },
    { name: 'YouTube', href: '#youtube', icon: 'youtube' },
  ],
  navigation: {
    dropdowns: [
      {
        label: 'About Us',
        items: [
          { label: 'Our Story', to: '/#about' },
          { label: 'Editorial Team', to: '/#team' },
          { label: 'Careers', to: '/#careers' },
        ],
      },
      {
        label: 'SEO Services',
        items: [
          { label: 'Guest Posting', to: '/submit-blog' },
          { label: 'Content Strategy', to: '/#strategy' },
          { label: 'Link Building', to: '/#links' },
        ],
      },
    ],
    middleLink: { label: 'Become an Author', to: '/submit-blog' },
    offersDropdown: {
      label: 'Offers',
      items: [
        { label: 'Starter Plan', to: '/#starter' },
        { label: 'Growth Bundle', to: '/#growth' },
        { label: 'Enterprise', to: '/#enterprise' },
      ],
    },
    bookCall: {
      label: 'Book a Call',
      to: '/#book-call',
    },
    cta: {
      label: 'Submit Blogs as a Guest',
      to: '/submit-blog',
    },
  },
  footer: {
    ctaStrip: {
      title: 'Have Questions?',
      description: 'Talk to our editorial and SEO team to find the right publishing plan for your brand.',
      buttonLabel: 'Contact Us',
      buttonTo: '/#book-call',
    },
    description:
      'Blogs is a modern publishing platform connecting thoughtful writers, industry experts, and curious readers worldwide.',
    quickLinks: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/#about' },
      { label: 'SEO Services', to: '/#strategy' },
      { label: 'Become an Author', to: '/submit-blog' },
      { label: 'Submit Blogs as a Guest', to: '/submit-blog' },
    ],
    newsletter: {
      title: 'Newsletter',
      placeholder: 'Enter your email',
      buttonLabel: 'Subscribe',
    },
    copyright: '© 2026 SumitDigitech. All rights reserved.',
    legalLinks: [
      { label: 'Privacy Policy', to: '/#privacy' },
      { label: 'Terms & Conditions', to: '/#terms' },
    ],
  },
};
