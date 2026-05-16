 

        // Navigation handlers (same as before)
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if (this.hostname && this.hostname !== location.hostname) return;
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    document.getElementById('nav-menu').classList.remove('active');
                    document.getElementById('menu-btn').querySelector('i').className = 'fa-solid fa-bars';
                    window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
                }
            });
        });

        window.addEventListener('scroll', () => {
            document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 100);
        });

        const menuBtn = document.getElementById('menu-btn');
        const navMenu = document.getElementById('nav-menu');
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuBtn.querySelector('i').className = navMenu.classList.contains('active') 
                ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
        document.addEventListener('click', e => {
            if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                navMenu.classList.remove('active');
                menuBtn.querySelector('i').className = 'fa-solid fa-bars';
            }
        });

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('active'));
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // ✅ PDF Generator — now includes Phone & Country
        function generatePDF(name, country, phone, tour, msg, date, time) {
            try {
                const doc = new jsPDF();
                const gold = [212, 175, 55];
                const forest = [27, 48, 34];

                doc.setFont('helvetica', 'bold').setTextColor(...gold).setFontSize(24);
                doc.text("KAMARI LUXURIOUS TOURS", 105, 30, { align: 'center' });
                doc.setFontSize(12).setTextColor(11, 26, 16);
                doc.text("Uganda • The Pearl of Africa", 105, 38, { align: 'center' });

                doc.setDrawColor(...gold).setLineWidth(0.5).line(40, 45, 170, 45);
                doc.setTextColor(...forest).setFontSize(18);
                doc.text("Personal Expedition Inquiry", 105, 60, { align: 'center' });

                doc.setFontSize(11).setTextColor(0);
                let y = 75;
                const add = (label, val) => {
                    if (!val) return;
                    doc.setFont('helvetica', 'bold').text(label, 40, y);
                    doc.setFont('helvetica', 'normal').text(val, 80, y);
                    y += 8;
                };

                add("Client Name:", name);
                add("Country:", country);
                add("Phone:", phone);
                add("Expedition:", tour);
                add("Date Sent:", `${date}, ${time}`);
                add("Data Consent:", "✅ Provided");

                if (msg) {
                    y += 5;
                    doc.setFont('helvetica', 'bold').text("Special Requests:", 40, y);
                    y += 5;
                    doc.setFont('helvetica', 'normal');
                    doc.text(doc.splitTextToSize(msg, 120), 40, y);
                }

                y += 12;
                doc.setFont('times', 'italic').setFontSize(10).setTextColor(...forest);
                const quote = `"I personally oversee every itinerary from the first email to the final departure. You are not a booking; you are our guest."`;
                doc.text(doc.splitTextToSize(quote, 130), 40, y);
                y += 8;
                doc.setFont('helvetica', 'bold').setTextColor(...gold);
                doc.text("— Ampiire Paul, CEO", 40, y + 5);

                y = 275;
                doc.setFontSize(9).setTextColor(100);
                doc.text("Generated on-site at kamari-tours.com", 105, y, { align: 'center' });
                doc.text("© 2026 Kamari Luxurious Tours • URSB & UTB Registered", 105, y + 5, { align: 'center' });

                doc.save(`Kamari_Inquiry_${name.replace(/\s+/g, '_')}_${Date.now()}.pdf`);

            } catch (e) {
                console.error("PDF Error:", e);
            }
        }

        // form script
        
  /* ── Modal open/close ── */
  function openModal(type) {
    const id = type === 'wa' ? 'modal-wa' : 'modal-email';
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  /* Site-wide Kamari inquiry tools */
  (() => {
    const KAMARI_PHONE = '256792915940';
    const KAMARI_EMAIL = 'paulkamari45@gmail.com';
    const PACKAGE_OPTIONS = [
      'The Grand Safari - Murchison, Queen Elizabeth, Ishasha and Bwindi',
      'The Gorilla and Great Apes Curator - Bwindi and Kibale',
      'The Ankole Heritage Experience - Nshenyi Cultural Village',
      'The Pearl of Silence - Lake Mutanda and Kalinzu',
      'Conservation and Culture Immersion - Semliki, Lake Mburo and Mgahinga',
      'Murchison Falls and Ziwa Rhino Extension',
      'Jinja, Itanda Falls and Source of the Nile',
      'Custom Uganda Luxury Safari'
    ];

    function packageOptionsMarkup() {
      return PACKAGE_OPTIONS.map(item => `<option>${item}</option>`).join('');
    }

    function buildWhatsAppUrl(message) {
      return `https://wa.me/${KAMARI_PHONE}?text=${encodeURIComponent(message)}`;
    }

    function readInquiryForm() {
      const get = id => {
        const el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };

      return {
        name: get('global-inquiry-name'),
        country: get('global-inquiry-country'),
        phone: get('global-inquiry-phone'),
        email: get('global-inquiry-email'),
        package: get('global-inquiry-package'),
        dates: get('global-inquiry-dates'),
        guests: get('global-inquiry-guests'),
        notes: get('global-inquiry-notes')
      };
    }

    function composeInquiryMessage(data) {
      return [
        'Kamari Luxurious Tours Uganda - Safari Inquiry',
        '',
        `Name: ${data.name || 'Not provided'}`,
        data.country ? `Country: ${data.country}` : '',
        data.phone ? `Phone: ${data.phone}` : '',
        data.email ? `Email: ${data.email}` : '',
        data.package ? `Preferred itinerary: ${data.package}` : '',
        data.dates ? `Travel dates: ${data.dates}` : '',
        data.guests ? `Guests: ${data.guests}` : '',
        data.notes ? `Notes: ${data.notes}` : '',
        '',
        'Please connect me with the Kamari tourism department.'
      ].filter(Boolean).join('\n');
    }

    function ensureInquiryModal() {
      if (document.getElementById('global-inquiry-overlay')) return;

      const modal = document.createElement('div');
      modal.className = 'global-inquiry-overlay';
      modal.id = 'global-inquiry-overlay';
      modal.innerHTML = `
        <div class="global-inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="global-inquiry-title">
          <button class="global-inquiry-close" type="button" aria-label="Close inquiry form" onclick="closeKamariInquiry()">x</button>
          <h2 id="global-inquiry-title">Plan Your Uganda Safari</h2>
          <p>Send your request directly to Kamari's tourism desk. The team will help with routing, permits, lodges, transfers, guides, and cultural experiences.</p>
          <form id="global-inquiry-form">
            <div class="inquiry-grid">
              <div>
                <label for="global-inquiry-name">Full Name *</label>
                <input id="global-inquiry-name" type="text" placeholder="Your name" required>
              </div>
              <div>
                <label for="global-inquiry-country">Country</label>
                <input id="global-inquiry-country" type="text" placeholder="Where are you travelling from?">
              </div>
              <div>
                <label for="global-inquiry-phone">Phone</label>
                <input id="global-inquiry-phone" type="tel" placeholder="+256 ...">
              </div>
              <div>
                <label for="global-inquiry-email">Email</label>
                <input id="global-inquiry-email" type="email" placeholder="you@example.com">
              </div>
              <div class="inquiry-full">
                <label for="global-inquiry-package">Preferred Itinerary</label>
                <select id="global-inquiry-package">
                  <option value="">Select a Uganda itinerary</option>
                  ${packageOptionsMarkup()}
                </select>
              </div>
              <div>
                <label for="global-inquiry-dates">Travel Dates</label>
                <input id="global-inquiry-dates" type="text" placeholder="e.g. August 2026 or flexible">
              </div>
              <div>
                <label for="global-inquiry-guests">Guests</label>
                <input id="global-inquiry-guests" type="text" placeholder="e.g. 2 adults">
              </div>
              <div class="inquiry-full">
                <label for="global-inquiry-notes">Special Requests</label>
                <textarea id="global-inquiry-notes" placeholder="Tell us about gorilla permits, Murchison Falls, Kazinga Channel, Itanda Falls, cultural dances, Imbalu, airport transfers, 4x4 cars, or guide needs."></textarea>
              </div>
            </div>
            <div class="inquiry-actions">
              <button type="submit"><i class="fa-brands fa-whatsapp"></i> Send to WhatsApp</button>
              <a id="global-inquiry-email-link" href="#"><i class="fa-solid fa-envelope"></i> Send by Email</a>
            </div>
          </form>
        </div>
      `;

      modal.addEventListener('click', event => {
        if (event.target === modal) closeKamariInquiry();
      });

      document.body.appendChild(modal);

      document.getElementById('global-inquiry-form').addEventListener('submit', event => {
        event.preventDefault();
        const data = readInquiryForm();
        if (!data.name) {
          alert('Please add your name before sending.');
          return;
        }
        window.open(buildWhatsAppUrl(composeInquiryMessage(data)), '_blank');
      });

      document.getElementById('global-inquiry-email-link').addEventListener('click', event => {
        event.preventDefault();
        const data = readInquiryForm();
        const subject = encodeURIComponent(`Uganda Safari Inquiry - ${data.name || 'Guest'}`);
        const body = encodeURIComponent(composeInquiryMessage(data));
        window.location.href = `mailto:${KAMARI_EMAIL}?subject=${subject}&body=${body}`;
      });
    }

    function ensureFloatingContact() {
      if (document.querySelector('.floating-contact')) return;

      const wrap = document.createElement('div');
      wrap.className = 'floating-contact';
      wrap.innerHTML = `
        <button type="button" onclick="openKamariInquiry()" aria-label="Open safari inquiry form" title="Safari inquiry">
          <i class="fa-solid fa-clipboard-list"></i>
        </button>
        <a href="${buildWhatsAppUrl('Hello Kamari Luxurious Tours Uganda. I would like to plan a Uganda safari.')}" target="_blank" rel="noopener" aria-label="Chat with Kamari on WhatsApp" title="WhatsApp Kamari">
          <i class="fa-brands fa-whatsapp"></i>
        </a>
      `;
      document.body.appendChild(wrap);
    }

    function enhanceFooter() {
      const footers = document.querySelectorAll('footer');
      if (!footers.length) return;

      const footerMarkup = `
        <div class="footer-grid">
          <div class="footer-col">
            <div class="footer-logo">KAMARI</div>
            <p>"Explore the pearl of Africa to its heights"</p>
            <p>Kamari Luxurious Tours Uganda SMC Limited crafts private, responsible, high-touch journeys through Uganda's primate forests, savannah parks, waterfalls, lakes, and cultural communities.</p>
          </div>
          <div class="footer-col">
            <h4>Itinerary Packages</h4>
            <ul>
              <li><a href="tours.html#grand-safari">The Grand Safari</a></li>
              <li><a href="tours.html#great-apes">Gorilla and Great Apes Curator</a></li>
              <li><a href="tours.html#ankole-heritage">Ankole Heritage Experience</a></li>
              <li><a href="tours.html#pearl-silence">The Pearl of Silence</a></li>
              <li><a href="tours.html#culture-immersion">Conservation and Culture Immersion</a></li>
              <li><a href="tours.html#jinja-itanda">Jinja and Itanda Falls Escape</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Services</h4>
            <ul>
              <li>Airport transfers</li>
              <li>Private 4x4 luxury safari cars</li>
              <li>Professional multilingual tour guides</li>
              <li>Gorilla and chimpanzee permit handling</li>
              <li>Lodge, hotel and camp reservations</li>
              <li>Cultural activity coordination</li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Tourism Desk</h4>
            <div class="footer-contact-line"><i class="fa-solid fa-phone"></i><a href="tel:+256792915940">+256 792 915 940</a></div>
            <div class="footer-contact-line"><i class="fa-brands fa-whatsapp"></i><a href="${buildWhatsAppUrl('Hello Kamari Luxurious Tours Uganda. I would like to plan a Uganda safari.')}" target="_blank" rel="noopener">WhatsApp Kamari</a></div>
            <div class="footer-contact-line"><i class="fa-solid fa-envelope"></i><a href="mailto:${KAMARI_EMAIL}">${KAMARI_EMAIL}</a></div>
            <div class="footer-contact-line"><i class="fa-solid fa-location-dot"></i><span>P.O Box 199058 Kampala GPO, Uganda</span></div>
            <div class="social-links">
              <a href="https://www.instagram.com/explore/search/keyword/?q=Kamari%20luxurious%20tours%20Uganda" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="https://www.facebook.com/search/top?q=Kamari%20luxtours" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="https://www.linkedin.com/search/results/all/?keywords=Kamari%20luxtours" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
              <a href="https://x.com/search?q=Kamari%20luxtours&src=typed_query" target="_blank" rel="noopener" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p style="font-size: 0.75rem; color: #777;">&copy; 2026 Kamari Luxurious Tours Uganda SMC Limited. Registered with URSB and aligned with Uganda Tourism Board licensing requirements.</p>
          <p style="font-size: 0.75rem; color: #777;">Website Designed By Mosh-Wycliff 2026 &copy; <a href="moshwycliff-spec.github.io/robo">see developer</a></p>
        </div>
      `;

      footers.forEach(footer => {
        footer.innerHTML = footerMarkup;
      });
    }

    window.openKamariInquiry = function() {
      ensureInquiryModal();
      document.getElementById('global-inquiry-overlay').classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    window.closeKamariInquiry = function() {
      const modal = document.getElementById('global-inquiry-overlay');
      if (modal) modal.classList.remove('active');
      document.body.style.overflow = '';
    };

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeKamariInquiry();
    });

    ensureInquiryModal();
    ensureFloatingContact();
    enhanceFooter();
  })();

  function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
  }

  function closeOnBackdrop(e, id) {
    if (e.target === document.getElementById(id)) closeModal(id);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.km-overlay.active').forEach(el => {
        el.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  });

  /* ── WhatsApp submit ── */
  function submitWhatsApp() {
    const name       = document.getElementById('wa-name').value.trim();
    const country    = document.getElementById('wa-country').value;
    const expedition = document.getElementById('wa-expedition').value;
    const dates      = document.getElementById('wa-dates').value.trim();
    const guests     = document.getElementById('wa-guests').value.trim();
    const message    = document.getElementById('wa-message').value.trim();

    if (!name || !country) {
      alert('Please fill in your full name and country before sending.');
      return;
    }

    const lines = [
      '✨ *Kamari Luxurious Tours – Inquiry*',
      '',
      `👤 *Name:* ${name}`,
      `🌍 *Country:* ${country}`,
      expedition ? `🗺️ *Expedition:* ${expedition}` : '',
      dates      ? `📅 *Dates:* ${dates}`            : '',
      guests     ? `👥 *Guests:* ${guests}`           : '',
      message    ? `📝 *Notes:* ${message}`           : '',
      '',
      '_I would like to inquire about a bespoke journey with Kamari._'
    ].filter(l => l !== undefined);

    const text = encodeURIComponent(lines.join('\n'));
    const phone = '256792915940';
    const url = `https://wa.me/${phone}?text=${text}`;

    // Show success state
    document.getElementById('wa-form').style.display = 'none';
    document.getElementById('wa-success').classList.add('show');

    // Update the fallback link
    document.querySelector('#wa-success a').href = url;

    // Open WhatsApp
    window.open(url, '_blank');

    // Auto-close modal after 3s
    setTimeout(() => {
      closeModal('modal-wa');
      // Reset form
      setTimeout(() => {
        document.getElementById('wa-form').style.display = '';
        document.getElementById('wa-success').classList.remove('show');
        document.getElementById('wa-name').value = '';
        document.getElementById('wa-country').value = '';
        document.getElementById('wa-expedition').value = '';
        document.getElementById('wa-dates').value = '';
        document.getElementById('wa-guests').value = '';
        document.getElementById('wa-message').value = '';
      }, 600);
    }, 3000);
  }

  /* ── Email submit ── */
  function submitEmail() {
    const name       = document.getElementById('em-name').value.trim();
    const email      = document.getElementById('em-email').value.trim();
    const country    = document.getElementById('em-country').value;
    const phone      = document.getElementById('em-phone').value.trim();
    const expedition = document.getElementById('em-expedition').value;
    const dates      = document.getElementById('em-dates').value.trim();
    const guests     = document.getElementById('em-guests').value.trim();
    const message    = document.getElementById('em-message').value.trim();

    if (!name || !email || !country) {
      alert('Please fill in your name, email, and country before sending.');
      return;
    }

    const to      = 'paulkamari45@gmail.com';
    const subject = encodeURIComponent(`Luxury Tour Inquiry – ${name} (${country})`);
    const body    = encodeURIComponent(
`Dear Paul,

I am writing to inquire about a bespoke journey with Kamari Luxurious Tours.

PERSONAL DETAILS
────────────────
Full Name:   ${name}
Email:       ${email}
Country:     ${country}
${phone ? `Phone:       ${phone}\n` : ''}
JOURNEY DETAILS
────────────────
${expedition ? `Expedition:  ${expedition}\n` : ''}${dates ? `Travel Dates: ${dates}\n` : ''}${guests ? `No. of Guests: ${guests}\n` : ''}
${message ? `ADDITIONAL NOTES\n────────────────\n${message}\n\n` : ''}I look forward to your personal response.

Kind regards,
${name}`
    );

    const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`;

    // Show success state
    document.getElementById('email-form').style.display = 'none';
    document.getElementById('email-success').classList.add('show');

    window.location.href = mailtoUrl;

    setTimeout(() => {
      closeModal('modal-email');
      setTimeout(() => {
        document.getElementById('email-form').style.display = '';
        document.getElementById('email-success').classList.remove('show');
        ['em-name','em-email','em-phone','em-dates','em-guests','em-message'].forEach(id => {
          document.getElementById(id).value = '';
        });
        document.getElementById('em-country').value = '';
        document.getElementById('em-expedition').value = '';
      }, 600);
    }, 3500);
  }
