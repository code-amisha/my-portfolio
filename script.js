/* ==========================================================
   Amisha Parkot – portfolio JavaScript
   Four small features, each in its own numbered block.
   Every block first checks that its HTML exists ("if (...)"),
   so one missing piece can never break the others.
   ========================================================== */


/* ---------- 1. Mobile menu (the ☰ button on phones) ---------- */

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

if (navToggle && navLinks) {
    const setMenu = (isOpen) => {
        navLinks.classList.toggle('open', isOpen);                    // show/hide the links
        navToggle.setAttribute('aria-expanded', String(isOpen));      // tells screen readers the state
        navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    };

    // Click the ☰ button: open if closed, close if open
    navToggle.addEventListener('click', () => {
        setMenu(!navLinks.classList.contains('open'));
    });

    // Close the menu after tapping a link, or when pressing Escape
    navLinks.addEventListener('click', (event) => {
        if (event.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenu(false);
    });
}


/* ---------- 2. Highlight the nav link of the section you are reading ---------- */

const sections = document.querySelectorAll('section[id]');
const menuLinks = document.querySelectorAll('#nav-links a');

if (menuLinks.length > 0) {
    // IntersectionObserver tells us when a section crosses a thin line in the middle of the screen
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                menuLinks.forEach((link) => {
                    const isCurrent = link.getAttribute('href') === '#' + entry.target.id;
                    link.classList.toggle('active', isCurrent);
                    if (isCurrent) link.setAttribute('aria-current', 'true');
                    else link.removeAttribute('aria-current');
                });
            });
        },
        { rootMargin: '-45% 0px -50% 0px' }   // only watch the middle strip of the screen
    );

    sections.forEach((section) => observer.observe(section));
}


/* ---------- 3. Contact form: check the fields and send the message ---------- */

// STEP FOR YOU: make a free form at https://formspree.io, copy your form link,
// and paste it between the quotes. It looks like: https://formspree.io/f/abcdwxyz
const FORM_ENDPOINT = 'https://formspree.io/f/moedbgya';

const form = document.getElementById('contact-form');
const statusText = document.getElementById('form-status');

if (form) {
    const sendButton = form.querySelector('button[type="submit"]');

    const showStatus = (type, message) => {
        if (!statusText) return;
        statusText.textContent = message;
        statusText.className = 'form-status ' + type;   // "success" or "error" (colors are in the CSS)
    };

    form.addEventListener('submit', async (event) => {
        event.preventDefault();                          // stop the page from reloading

        // Let the browser check "required" and the email format
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (!FORM_ENDPOINT) {
            showStatus('error', "The form isn't connected yet. Please email me directly.");
            return;
        }

        sendButton.disabled = true;
        sendButton.textContent = 'Sending...';
        showStatus('', '');

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });

            if (!response.ok) throw new Error('Request failed');

            form.reset();
            showStatus('success', 'Thanks! Your message was sent.');
        } catch (error) {
            showStatus('error', 'Something went wrong. Please try again or email me directly.');
        } finally {
            sendButton.disabled = false;
            sendButton.textContent = 'Send Message';
        }
    });
}


/* ---------- 4. Footer year updates itself ---------- */

const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();