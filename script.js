// Nav background on scroll
const nav = document.getElementById('siteNav');
if(nav){
  window.addEventListener('scroll', () => {
    if(window.scrollY > 40){ nav.classList.add('scrolled'); }
    else{ nav.classList.remove('scrolled'); }
  }, { passive:true });
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
if(navToggle && navLinks){
  navToggle.addEventListener('click', () => {
    navLinks.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}
document.addEventListener('click', (e) => {
  if(e.target.classList.contains('nav-close') || (navLinks && navLinks.classList.contains('open') && e.target.tagName === 'A')){
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Scroll reveal
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!prefersReduced){
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal-up, .ledger-row').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal-up, .ledger-row').forEach(el => el.classList.add('in-view'));
}

// Pre-fill contact form from a listing enquiry link (?listing=Name)
const params = new URLSearchParams(window.location.search);
const listingParam = params.get('listing');
const messageField = document.getElementById('message');
const interestField = document.getElementById('interest');
if(listingParam && messageField){
  messageField.value = `I would like more information regarding: ${decodeURIComponent(listingParam)}`;
}
if(listingParam && interestField){
  interestField.value = 'Luxury Residences';
}

// Contact form: submits natively to Netlify Forms (captured in the Netlify dashboard) when
// this site is hosted on Netlify. If that submission fails — e.g. running somewhere without
// form-handling support — it falls back to opening a pre-filled email instead.
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const company = document.getElementById('company').value.trim();
    const portfolioSize = document.getElementById('portfolio_size').value;
    const investmentRange = document.getElementById('investment_range').value;
    const holdPeriod = document.getElementById('hold_period').value;
    const liquidity = document.getElementById('liquidity_timeframe').value;
    const targetReturn = document.getElementById('target_return').value;
    const objective = document.getElementById('objective').value;
    const interest = document.getElementById('interest').value;
    const propertyCategory = document.getElementById('property_category').value;
    const message = document.getElementById('message').value.trim();

    const formData = new FormData(contactForm);
    const encoded = new URLSearchParams(formData).toString();

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encoded
    }).then((res) => {
      if(!res.ok) throw new Error('Form endpoint unavailable');
      if(status){
        status.textContent = 'Thank you — your enquiry has been sent. We will respond directly and discreetly.';
        status.classList.add('show');
      }
      contactForm.reset();
    }).catch(() => {
      // Fallback: open a pre-filled email so the enquiry is never lost
      const subject = `Private Consultation Request — ${name || 'New Enquiry'}`;
      const body =
`Name: ${name}
Email: ${email}
Phone: ${phone}
Company / Family Office: ${company}

What They Need: ${objective}
Portfolio Size: ${portfolioSize}
Investment Range: ${investmentRange}
Hold Period: ${holdPeriod}
Liquidity / Timeframe: ${liquidity}
Target Return: ${targetReturn}

Area of Interest: ${interest}
Property Category: ${propertyCategory}

Anything Else:
${message}`;
      const mailto = `mailto:hello@zenhomesglobal.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if(status){
        status.textContent = 'Opening your email client to send this enquiry to hello@zenhomesglobal.com…';
        status.classList.add('show');
      }
      window.location.href = mailto;
    });
  });
}

// Share bar: copy-link button (LinkedIn/WhatsApp/X are plain share-intent links, no JS needed)

// WhatsApp icon button: no href, so the number never shows in a link-hover preview
document.querySelectorAll('.whatsapp-icon-link[data-wa]').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.open('https://wa.me/' + btn.getAttribute('data-wa'), '_blank', 'noopener');
  });
});

document.querySelectorAll('.share-copy').forEach((btn) => {
  btn.addEventListener('click', () => {
    const url = btn.getAttribute('data-url') || window.location.href;
    const label = btn.querySelector('.share-copy-label');
    const showCopied = () => {
      btn.classList.add('copied');
      if(label){ label.textContent = 'Copied'; label.classList.add('show'); }
      setTimeout(() => {
        btn.classList.remove('copied');
        if(label){ label.classList.remove('show'); }
      }, 1600);
    };
    if(navigator.clipboard && window.isSecureContext){
      navigator.clipboard.writeText(url).then(showCopied).catch(() => fallbackCopy(url, showCopied));
    } else {
      fallbackCopy(url, showCopied);
    }
  });
});
function fallbackCopy(text, done){
  const temp = document.createElement('textarea');
  temp.value = text;
  temp.style.position = 'fixed';
  temp.style.opacity = '0';
  document.body.appendChild(temp);
  temp.select();
  try { document.execCommand('copy'); done(); } catch(e) {}
  document.body.removeChild(temp);
}

// Newsletter form: submits natively to Netlify Forms, same as the contact form, and shows
// an inline confirmation instead of navigating away to Netlify's default success page.
const newsletterForm = document.getElementById('newsletterForm');
if(newsletterForm){
  newsletterForm.addEventListener('submit', function(e){
    e.preventDefault();
    const status = document.getElementById('newsletterStatus');
    const formData = new FormData(newsletterForm);
    const encoded = new URLSearchParams(formData).toString();

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encoded
    }).then((res) => {
      if(!res.ok) throw new Error('Form endpoint unavailable');
      if(status){
        status.textContent = "You're on the list — look out for our next market note.";
        status.classList.add('show');
      }
      newsletterForm.reset();
    }).catch(() => {
      if(status){
        status.textContent = 'Something went wrong. Email hello@zenhomesglobal.com and we\'ll add you directly.';
        status.classList.add('show');
      }
    });
  });
}

// Floating WhatsApp button (all pages except contact)
(function(){
  if (/contact(\.html)?\/?$/.test(location.pathname)) return;
  var a=document.createElement('a');
  a.href='https://wa.me/971568564672'; a.className='wa-float'; a.target='_blank'; a.rel='noopener';
  a.setAttribute('aria-label','Chat with Zen Homes on WhatsApp');
  a.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.4 16 26.4zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
  document.body.appendChild(a);
})();

/* ===== Google Analytics with consent (Consent Mode v2) =====
   Set GA_ID to your Measurement ID (G-XXXXXXXXXX). Analytics loads only after "Accept". */
(function(){
  var GA_ID = '';
  if (!GA_ID || location.pathname.indexOf('/vault') === 0) return;
  var KEY = 'zh_consent';
  var get = function(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } };
  var set = function(v){ try { localStorage.setItem(KEY, v); } catch(e){} };
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  var loaded = false;
  function load(){
    if (!GA_ID || loaded) return; loaded = true;
    gtag('consent','update',{analytics_storage:'granted'});
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', GA_ID, {anonymize_ip:true});
  }
  function banner(){
    if (document.getElementById('zhConsent')) return;
    var b = document.createElement('div'); b.id = 'zhConsent'; b.setAttribute('role','dialog'); b.setAttribute('aria-label','Cookie preferences');
    b.innerHTML = '<p>We use analytics cookies to understand how the site is used. No advertising, no data sold. <a href="/privacy/">Privacy policy</a></p>'+
      '<div><button type="button" data-c="decline">Decline</button><button type="button" data-c="accept">Accept</button></div>';
    b.addEventListener('click', function(e){
      var c = e.target.getAttribute && e.target.getAttribute('data-c'); if (!c) return;
      set(c === 'accept' ? 'granted' : 'denied');
      if (c === 'accept') load(); else gtag('consent','update',{analytics_storage:'denied'});
      b.remove();
    });
    document.body.appendChild(b);
  }
  var v = get();
  if (v === 'granted') load(); else if (v !== 'denied') document.addEventListener('DOMContentLoaded', banner), (document.readyState !== 'loading' && banner());
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-cookie-settings]'); if (!a) return;
    e.preventDefault(); banner();
  });
  // Track enquiry form submits and WhatsApp clicks as GA events
  document.addEventListener('submit', function(e){ var n = e.target.getAttribute('name'); if (n) gtag('event','generate_lead',{form_name:n}); }, true);
  document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('a[href*="wa.me"]'); if (a) gtag('event','whatsapp_click'); }, true);
})();
