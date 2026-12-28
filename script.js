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

const observer = new IntersectionObserver(entries =>
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  }), { threshold: .12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Certificates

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
    src: 'assets/certificates/I%26I%20Internship%20Letter%20Areeb%20Nadeem.pdf.pdf',
    title: 'Ignite and Infinite',
    year: '2026 · Software Engineering Intern',
    type: 'INTERNSHIP COMPLETION LETTER',
    label: 'Ignite and Infinite',
    format: 'pdf'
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

// Certificate buttons

const stepper = document.querySelector('.cert-stepper');

if (stepper) {
  certificates.forEach((cert, index) => {
    if (stepper.querySelector(`[data-cert="${index}"]`)) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cert-tab';
    button.dataset.cert = index;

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

// Image and PDF viewer

const pdfViewers = new WeakMap();

function renderCertificate(image, certificate, isModal = false) {

  if (pdfViewers.has(image)) {
    const oldViewer = pdfViewers.get(image);
    oldViewer.remove();
    pdfViewers.delete(image);
  }

  image.style.display = '';

  if (certificate.format === 'pdf') {

    image.style.display = 'none';

    const viewer = document.createElement('div');

    viewer.style.width = '100%';
    viewer.style.maxWidth = isModal ? '900px' : '100%';
    viewer.style.margin = '0 auto';
    viewer.style.textAlign = 'center';

    const pdf = document.createElement('iframe');

    pdf.src = certificate.src;
    pdf.title = certificate.title;
    pdf.style.width = '100%';
    pdf.style.height = isModal ? '75vh' : '500px';
    pdf.style.border = 'none';
    pdf.style.borderRadius = '10px';
    pdf.style.background = '#ffffff';

    const link = document.createElement('a');

    link.href = certificate.src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Open Certificate PDF ↗';
    link.style.display = 'inline-block';
    link.style.margin = '12px';
    link.style.padding = '10px 20px';
    link.style.background = '#222222';
    link.style.color = '#ffffff';
    link.style.borderRadius = '8px';
    link.style.textDecoration = 'none';

    viewer.appendChild(pdf);
    viewer.appendChild(link);

    image.insertAdjacentElement('afterend', viewer);
    pdfViewers.set(image, viewer);

  } else {

    image.src = certificate.src;
    image.alt = certificate.title;

  }
}

// Certificate viewer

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

  renderCertificate(certImage, c);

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

document.querySelectorAll('.certificate-link').forEach(btn =>
  btn.addEventListener('click', () => {

    selectCert(btn.dataset.cert);

    document.getElementById('certificates')
      .scrollIntoView({ behavior: 'smooth' });

    setTimeout(openModal, 420);
  })
);

// Certificate modal

const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');

function openModal() {

  renderCertificate(
    modalImage,
    certificates[currentCert],
    true
  );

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

document.getElementById('modalPrev')
  .addEventListener('click', () => {

    selectCert(
      (currentCert + certificates.length - 1) %
      certificates.length
    );

    renderCertificate(
      modalImage,
      certificates[currentCert],
      true
    );
  });

document.getElementById('modalNext')
  .addEventListener('click', () => {

    selectCert(
      (currentCert + 1) % certificates.length
    );

    renderCertificate(
      modalImage,
      certificates[currentCert],
      true
    );
  });

modal.addEventListener('click', e => {

  if (e.target === modal) closeModal();

});

document.addEventListener('keydown', e => {

  if (e.key === 'Escape') closeModal();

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
