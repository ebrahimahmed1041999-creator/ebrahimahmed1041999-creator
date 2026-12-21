/* Google Analytics 4.
   1. Create a GA4 property at analytics.google.com and copy the Measurement ID (looks like G-ABC123XYZ9).
   2. Paste it between the quotes below. Leave it empty to keep analytics off.
   WhatsApp clicks are sent as the "whatsapp_click" event; mark it as a key event in GA4. */
(function () {
  'use strict';
  var GA_ID = '';
  if (!GA_ID) { return; }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
})();
