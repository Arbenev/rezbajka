/* ============================================================================
   AKROUND PR — SITE CONFIGURATION
   ----------------------------------------------------------------------------
   This is the ONLY file you need to edit to change contact details, the form
   webhook, or the company name. No other file needs to be touched.
   Everything is plain text between quotes — edit, save, re-upload.
   ============================================================================ */

window.AKROUND_CONFIG = {

  /* ---- 1. COMPANY ------------------------------------------------------- */
  brand: {
    name: 'Akround PR',
    // Year the company started — used for the "© 2023–2026" range in the footer.
    foundedYear: 2023,
    // Full public URL of the site. Used for canonical + link previews.
    // IMPORTANT: change this to your real domain after deploying.
    url: 'https://akround.rs',
  },

  /* ---- 2. CONTACTS ------------------------------------------------------
     Leave any value as an empty string ('') to hide that button completely.
     -------------------------------------------------------------------- */
  contacts: {
    // Telegram username WITHOUT the @ sign.
    telegram: 'akroundpr',              // TODO: replace with the real username

    // WhatsApp number in international format, digits only, no + or spaces.
    // Serbia example: 381601234567
    whatsapp: '381600000000',           // TODO: replace with the real number

    // Shown as a clickable phone number. Written the way you want it read.
    phoneDisplay: '+381 60 000 0000',   // TODO: replace with the real number

    // Optional. Leave '' to hide.
    email: 'hello@akround.rs',          // TODO: replace or set to ''
  },

  /* ---- 3. CONTACT FORM --------------------------------------------------
     The form sends a POST request to your own webhook (Make.com / n8n /
     Zapier / anything that accepts HTTP).

     HOW TO CONNECT IT
     1. In Make.com add a "Custom webhook" module (or in n8n a "Webhook" node,
        method POST). Copy the URL it gives you.
     2. Paste that URL into webhookUrl below and re-upload the site.
     3. Submit the form once — your scenario will capture the data structure.

     WHAT GETS SENT (JSON):
       {
         "name":      "Marko",
         "contact":   "+381 60 123 4567",
         "message":   "Need to automate order intake",
         "lang":      "sr",            // language the visitor used
         "page":      "https://akround.rs/",
         "submittedAt": "2026-08-17T10:24:00.000Z"
       }

     NOTE: the request is sent with Content-Type "text/plain" on purpose. The
     body is still JSON — this avoids the browser CORS preflight, so Make and
     n8n accept it without any extra CORS configuration. In Make use "Parse
     JSON"; in n8n the body arrives as a JSON string on the webhook node.

     If webhookUrl is left empty, or if the request fails, the form falls back
     to opening Telegram/WhatsApp with the message pre-filled — so you never
     lose a lead while the webhook is not set up yet.
     -------------------------------------------------------------------- */
  form: {
    webhookUrl: '',                     // TODO: paste your Make/n8n webhook URL

    // Milliseconds a visitor must spend on the form before it can be sent.
    // Simple, invisible spam protection. 0 disables it.
    minFillTimeMs: 3000,
  },

  /* ---- 4. DISPLAY OPTIONS ----------------------------------------------- */
  options: {
    // Show the small "typical project examples" label above the case studies.
    // Keep this true while the cases are illustrative rather than real,
    // audited client results. Set to false once you replace them with real
    // client data (and ideally add the client's name).
    caseStudiesAreExamples: true,

    // Default language when the browser language is neither Serbian nor
    // Russian. 'sr' or 'ru'.
    fallbackLang: 'sr',
  },
};
