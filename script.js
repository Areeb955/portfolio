const menuButton = document.getElementById('menuButton');
const mobileMenu = document.getElementById('mobileMenu');

menuButton.addEventListener('click', () => {

  const open = mobileMenu.classList.toggle('open');

  menuButton.setAttribute('aria-expanded', open);
  mobileMenu.setAttribute('aria-hidden', !open);

});

mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {

    mobileMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');

  })
);

// Scroll animation

const observer = new IntersectionObserver(entries =>
  entries.forEach(e => {

    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }

  }), { threshold: .12 }
);

document.querySelectorAll('.reveal').forEach(el =>
  observer.observe(el)
);

// All certificates

const certificates = [

  {
    src: 'assets/certificates/air-eagle.jpg',
    title: 'Air Eagle (Pvt) Ltd',
    year: '2026 · Web Development',
    type: 'INTERNSHIP COMPLETION LETTER'
  },

  {
    src: 'assets/certificates/pakistan-airports-authority.jpg',
    title: 'Pakistan Airports Authority',
    year: '2025 · Information Technology',
    type: 'CERTIFICATE OF INTERNSHIP'
  },

  {
    src: 'assets/certificates/airsial.jpg',
    title: 'AirSial Limited',
    year: '2025 · Operations & IT',
    type: 'INTERNSHIP COMPLETION LETTER'
  },

  {
    src: 'assets/certificates/big-futur-digital.jpg',
    title: 'BIG Futur Digital',
    year: '2024 · Web Development',
    type: 'INTERNSHIP COMPLETION'
  },

  {
    src: 'assets/certificates/ignite-infinite.jpg',
    title: 'Ignite and Infinite',
    year: '2026 · Software Engineering Intern',
    type: 'INTERNSHIP COMPLETION LETTER',
    label: 'Ignite and Infinite'
  },

  {
    src: 'assets/certificates/2447e98a-82c6-46c4-8eb2-0ac85449f1e6.jpeg',
    title: '15th IEEEP Fair 2026',
    year: '18–20 August 2026 · Expo Centre Karachi',
    type: 'CERTIFICATE OF APPRECIATION',
    label: 'IEEEP Fair'
  },

  {
    src: 'assets/certificates/7989b217-add2-4ea1-ba40-1be98e24cbcf.jpeg',
    title: 'Sindh Youth Science & Tech Festival',
    year: '28–30 November 2025 · Government of Sindh',
    type: 'CERTIFICATE OF PARTICIPATION',
    label: 'Science & Tech Festival'
  }

];

// Automatically add new certificate buttons

const stepper = document.querySelector('.cert-stepper');

if (stepper) {

  certificates.forEach((cert, index) => {

    if (stepper.querySelector(`[data-cert="${index}"]`)) return;

    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'cert-tab';
    button.dataset.cert = String(index);

    button.innerHTML = `
      <span>${String(index + 1).padStart(2, '0')}</span>
      <strong>${cert.label || cert.title}</strong>
      <small>${cert.year.match(/20\d{2}/)[0]}</small>
    `;

    stepper.appendChild(button);

  });

  stepper.style.gridTemplateColumns =
    'repeat(auto-fit, minmax(min(140px, 100%), 1fr))';

}

// Certificate image viewer

let currentCert = 0;

const certImage = document.getElementById('certificateImage');
const certTitle = document.getElementById('certificateTitle');
const certYear = document.getElementById('certificateYear');
const certType = document.getElementById('certificateType');

const tabs = [...document.querySelectorAll('.cert-tab')];

function selectCert(index) {

  const c = certificates[Number(index)];

  if (!c) return;

  currentCert = Number(index);

  certImage.src = c.src;
  certImage.alt = c.title;

  certTitle.textContent = c.title;
  certYear.textContent = c.year;
  certType.textContent = c.type;

  tabs.forEach(t =>

    t.classList.toggle(
      'active',
      Number(t.dataset.cert) === currentCert
    )

  );

}

tabs.forEach(t =>

  t.addEventListener('click', () =>
    selectCert(t.dataset.cert)
  )

);

// Internship certificate buttons

document.querySelectorAll('.certificate-link').forEach(btn =>

  btn.addEventListener('click', () => {

    selectCert(btn.dataset.cert);

    document.getElementById('certificates')
      .scrollIntoView({ behavior: 'smooth' });

    setTimeout(openModal, 420);

  })

);

// Full-size certificate modal

const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');

function updateModalImage() {

  modalImage.src = certificates[currentCert].src;
  modalImage.alt = certificates[currentCert].title;

}

function openModal() {

  updateModalImage();

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';

}

function closeModal() {

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';

}

document.getElementById('openCertificate')
  .addEventListener('click', openModal);

document.getElementById('modalClose')
  .addEventListener('click', closeModal);

// Previous certificate

document.getElementById('modalPrev')
  .addEventListener('click', () => {

    selectCert(
      (currentCert + certificates.length - 1) %
      certificates.length
    );

    updateModalImage();

  });

// Next certificate

document.getElementById('modalNext')
  .addEventListener('click', () => {

    selectCert(
      (currentCert + 1) % certificates.length
    );

    updateModalImage();

  });

// Close modal

modal.addEventListener('click', e => {

  if (e.target === modal) {
    closeModal();
  }

});

// Keyboard navigation

document.addEventListener('keydown', e => {

  if (e.key === 'Escape') {
    closeModal();
  }

  if (
    modal.classList.contains('open') &&
    e.key === 'ArrowLeft'
  ) {

    document.getElementById('modalPrev').click();

  }

  if (
    modal.classList.contains('open') &&
    e.key === 'ArrowRight'
  ) {

    document.getElementById('modalNext').click();

  }

});

// Vercel/GitHub smart links

(function () {

  const cfg = window.__PORTFOLIO_BUILD__ || {};

  const liveUrl =
    cfg.deploymentUrl || window.location.origin;

  const portfolioLink =
    document.getElementById('portfolioLink');

  const portfolioText =
    document.getElementById('portfolioUrlText');

  if (portfolioLink) {

    portfolioLink.href = liveUrl;

  }

  if (portfolioText) {

    try {

      portfolioText.textContent =
        new URL(liveUrl).host + ' ↗';

    } catch (e) {

      portfolioText.textContent =
        'Open live portfolio ↗';

    }

  }

  const githubLinks = [

    document.getElementById('githubLink'),
    document.getElementById('contactGithubLink')

  ].filter(Boolean);

  const githubText =
    document.getElementById('githubLinkText');

  if (cfg.githubUrl) {

    githubLinks.forEach(a => {

      a.href = cfg.githubUrl;

      a.removeAttribute('aria-disabled');

      a.classList.remove('disabled-link');

    });

    if (githubText) {

      githubText.textContent =
        (cfg.repoName || 'Open repository') + ' ↗';

    }

  } else {

    githubLinks.forEach(a => {

      a.href = 'https://github.com/';

      a.classList.add('disabled-link');

      a.title =
        'Deploy this portfolio to Vercel by importing your GitHub repository to auto-link it here.';

    });

    if (githubText) {

      githubText.textContent =
        'GitHub repo auto-links after Vercel Git import';

    }

  }

})();
