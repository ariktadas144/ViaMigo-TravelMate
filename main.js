document.addEventListener('DOMContentLoaded', () => {
  // --- Language Management ---
  const langToggleBtn = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('tm_lang') || 'en';
  
  const updateLanguage = (lang) => {
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (translations[lang][key]) {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
          element.placeholder = translations[lang][key];
        } else {
          element.innerText = translations[lang][key];
        }
      }
    });
    if(langToggleBtn) {
      langToggleBtn.innerText = lang === 'en' ? 'HI' : 'EN';
    }
  };

  updateLanguage(currentLang);

  if(langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      localStorage.setItem('tm_lang', currentLang);
      updateLanguage(currentLang);
    });
  }

  // --- Accordion Logic (FAQ) ---
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const accordion = header.parentElement;
      accordion.classList.toggle('active');
    });
  });

  // --- Filter Logic (Destinations/Experiences) ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('.filter-item');
  
  if(filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active from all
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');
        filterItems.forEach(item => {
          if(filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // --- Common Navigation Selection ---
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentUrl = window.location.pathname.split('/').pop();
  navLinks.forEach(link => {
    if(link.getAttribute('href') === currentUrl || (currentUrl === '' && link.getAttribute('href') === 'index.html')) {
        link.classList.add('active');
    }
  });

  // --- Global Interaction Modal ---
  const modalHTML = `
    <div id="info-modal" class="modal-overlay">
      <div class="modal-box">
        <h3 id="modal-title">Action Successful</h3>
        <p id="modal-desc">This is a dynamic action.</p>
        <button id="modal-close" class="btn-primary" style="margin-top:1.5rem;">Close</button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const modal = document.getElementById('info-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');

  if(modalClose) {
    modalClose.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  // Attach to exploration/save buttons globally
  document.querySelectorAll('.btn-primary').forEach(btn => {
    if(btn.tagName === 'A') return; // let anchor tags navigate normally
    if(btn.type === 'submit') return; // let forms submit normally
    if(btn.id === 'btn-submit' || btn.id === 'btn-calc' || btn.id === 'btn-weather') return; // existing logic overrides

    btn.addEventListener('click', (e) => {
      const text = btn.innerText.toLowerCase();
      if(text.includes('explore') || text.includes('view') || text.includes('search')) {
         modalTitle.innerText = "Unlock Full Discovery";
         modalDesc.innerText = "Please log in or sign up to view detailed day-by-day itineraries, complete pricing guides, and interactive maps.";
         modal.style.display = 'flex';
      } else if(text.includes('save')) {
         modalTitle.innerText = "Trip Saved!";
         modalDesc.innerText = "This itinerary has been successfully saved to your profile.";
         modal.style.display = 'flex';
      } else {
         modalTitle.innerText = "Feature Coming Soon";
         modalDesc.innerText = "We are currently improving this feature. Stay tuned!";
         modal.style.display = 'flex';
      }
    });
  });
});
