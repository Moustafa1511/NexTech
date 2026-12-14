/* Single place to edit business settings. No build step needed. */
window.NEXTECH = {
  // LAUNCH GATE (brand manual p.24): keep true until trademark/domain/legal clearance is complete.
  // While true: pages carry noindex (search engines are told to skip the site). The visible "preview" banner has been removed.
  preLaunch: true,

  // Where waitlist/enquiry forms go. Options:
  //  1) Set formEndpoint to a Formspree / Getform / Netlify-compatible URL (POST, JSON) -> submits in-page.
  //  2) Leave it empty -> the form opens the visitor's email app addressed to contactEmail.
  formEndpoint: '',
  contactEmail: 'nextech1245@gmail.com',   // public academy mailbox (footer link and mailto fallback for the application form)

  // Public academy social profiles. Leave unused channels empty.
  social: {
    instagram: 'https://www.instagram.com/nextech1254/',
    tiktok: '',
    youtube: '',
    facebook: 'https://www.facebook.com/profile.php?id=61596803693832'
  },
  phone: '0150 150 9899',      // public mobile number in Egyptian local or international format
  whatsapp: '201501509899'    // public WhatsApp number as digits only, including country code
};
