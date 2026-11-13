const resumeSection = document.getElementById('resume');
const featuredProjects = document.getElementById('portfolio');

if (resumeSection && featuredProjects) {
    featuredProjects.before(resumeSection);
}

document.querySelectorAll('.experience-toggle').forEach((button) => {
    button.addEventListener('click', () => {
        const highlights = document.getElementById(button.getAttribute('aria-controls'));
        if (!highlights) {
            return;
        }

        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!expanded));
        highlights.hidden = expanded;

        const company = button.closest('.experience-card')
            ?.querySelector('.experience-heading-copy .university')
            ?.textContent.split(' / ')[0]
            ?.split(' · ')[0]
            ?.trim() || 'company';
        button.setAttribute(
            'aria-label',
            `${expanded ? 'Show' : 'Hide'} ${company} highlights`
        );
        button.textContent = expanded ? '+' : '−';
    });
});

const companyProjects = {
    'du.png': {
        company: 'du',
        details: 'UAE telecom provider offering mobile, broadband, ICT, network and fintech services.',
        source: 'https://www.du.ae/who-we-are'
    },
    'takafulbazaar.svg': {
        company: 'Takaful Bazaar',
        details: 'Digital takaful marketplace with an insurance e-commerce mobile experience.',
        source: 'https://takafulbazaar.pk/'
    },
    'lfd.png': {
        company: 'Love For Data',
        details: 'Selected work included client collaboration, mobile apps and custom software libraries.',
        source: 'https://www.lovefordata.com/'
    },
    'instakin.png': {
        company: 'Instakin',
        details: 'A family support and delivery service helping people arrange essentials for loved ones back home.',
        source: 'https://instakin.com/'
    },
    'symits.jpg': {
        company: 'Symits',
        details: 'Mobile app work included reusable components and white-label apps for restaurant brands.'
    },
    'expando.jpg': {
        company: 'Expando',
        details: 'Selected web and mobile work included app releases, hosting, maintenance and product features.',
        source: 'https://expando.com.pk/'
    },
    'gridizen.png': {
        company: 'Gridizen',
        details: 'Property-management mobile app featured in the portfolio.',
        source: 'https://gridizen.co.uk/'
    },
    'indolj-new.png': {
        company: 'Indolj',
        details: 'Restaurant technology platform for online ordering, point of sale and delivery operations.',
        source: 'https://www.indolj.pk/'
    },
    'kidzlim.png': {
        company: 'Kidzlim',
        details: 'Smart, safe Islamic learning app for children, with Quran and Arabic lessons, quizzes and activities.',
        source: 'https://www.kidzlim.co.uk/'
    },
    'layzee.jpg': {
        company: 'Layzee',
        details: 'Home-cleaning services mobile app featured in the portfolio.'
    },
    'oritech.png': {
        company: 'Oritech',
        details: 'Selected web-portal work for an oils and lubricants business.'
    },
    'sas.png': {
        company: 'SAS Clearing',
        details: 'Karachi customs-clearing and freight services across air, ocean and road transport.',
        source: 'https://www.sasclearing.com/'
    },
    'commander.png': {
        company: 'Commander City',
        details: 'A planned housing community near Karachi, with residential amenities and community facilities.',
        source: 'https://www.commandercity.com.pk/'
    },
    'carsea.jpg': {
        company: 'CarSea',
        details: 'Seatrade Colombia’s shipping agency, coordinating port services and cargo handling.',
        source: 'https://www.seatrade.com/agencies/carsea-2/'
    },
    'chokus.png': {
        company: 'Chokus',
        details: 'Pakistan-focused coverage of technology, telecom, economic developments and career opportunities.',
        source: 'https://chokus.pk/about-us/'
    },
    'credkin.png': {
        company: 'Credkin',
        details: 'Employee financial-wellbeing platform focused on financial literacy and healthier money habits.',
        source: 'https://theorg.com/org/credkin'
    },
    'enjoin.svg': {
        company: 'Enjoin',
        details: 'Client logo featured in the portfolio’s selected company and project work.'
    },
    'linnk.png': {
        company: 'Linnk',
        details: 'Linnk Group connects companies with STEM talent through consulting, managed services and advisory.',
        source: 'https://www.linnk.com/'
    },
    'FarazBuilders.jpg': {
        company: 'Faraz Builders',
        details: 'Builder and real-estate brand featured in the portfolio’s selected client work.'
    },
    'khanCollection.jpg': {
        company: 'Khan Collection',
        details: 'Client logo featured in the portfolio’s selected company and project work.'
    },
    'systems.jpeg': {
        company: 'Systems Limited',
        details: 'Enterprise IT consulting and digital transformation company; Techvista is its MEA business.',
        source: 'https://www.systemsltd.com/MEA'
    },
    'network.jpg': {
        company: 'Network International',
        details: 'Payments technology provider supporting merchants, banks, fintechs and telecom companies.',
        source: 'https://www.network.ae/en'
    },
    'synechron.svg': {
        company: 'Synechron',
        details: 'Digital transformation consulting and technology services for financial services and other industries.',
        source: 'https://www.synechron.com/'
    }
};

document.querySelectorAll('.logos .marquee-img-main').forEach((logo) => {
    const image = logo.querySelector('img');
    const filename = image?.getAttribute('src')?.split('/').pop();
    const project = companyProjects[filename];
    if (!project) {
        return;
    }

    const front = document.createElement('span');
    front.className = 'company-card-face company-card-front';
    const back = document.createElement('span');
    back.className = 'company-card-face company-card-back';
    const name = document.createElement('strong');
    name.textContent = project.company;
    const details = document.createElement('span');
    details.textContent = project.details;
    back.append(name, details);

    image.alt = `${project.company} logo`;
    front.append(image);
    const inner = document.createElement('span');
    inner.className = 'company-card-inner';
    inner.append(front, back);

    const toggle = document.createElement('button');
    toggle.className = 'company-card-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', `Show details for ${project.company}`);
    toggle.append(inner);

    const actions = document.createElement('span');
    actions.className = 'company-card-actions';
    if (project.source) {
        const source = document.createElement('a');
        source.className = 'company-source-link';
        source.href = project.source;
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.textContent = 'Company site';
        actions.append(source);
    }

    logo.classList.add('company-logo-card');
    logo.replaceChildren(toggle, actions);
    logo.dataset.company = project.company;
});

document.querySelectorAll('.company-carousel').forEach((carousel) => {
    const scroller = carousel.querySelector('.logos');
    const buttons = [...carousel.querySelectorAll('.company-carousel-nav')];
    if (!scroller || buttons.length !== 2) {
        return;
    }

    const updateButtons = () => {
        const maxScroll = scroller.scrollWidth - scroller.clientWidth;
        buttons.forEach((button) => {
            const direction = Number(button.dataset.direction);
            button.disabled = direction < 0
                ? scroller.scrollLeft <= 1
                : scroller.scrollLeft >= maxScroll - 1;
        });
    };

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const card = scroller.querySelector('.company-logo-card');
            const gap = Number.parseFloat(getComputedStyle(scroller.querySelector('.marquee__content')).gap) || 0;
            const step = (card?.getBoundingClientRect().width || scroller.clientWidth) + gap;
            scroller.scrollBy({
                left: Number(button.dataset.direction) * step,
                behavior: 'smooth'
            });
        });
    });

    scroller.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    updateButtons();
});

function setActiveCompanyCard(activeCard) {
    document.querySelectorAll('.company-logo-card.is-flipped').forEach((card) => {
        if (card === activeCard) {
            return;
        }

        card.classList.remove('is-flipped');
        const toggle = card.querySelector('.company-card-toggle');
        toggle?.setAttribute('aria-expanded', 'false');
        toggle?.setAttribute('aria-label', `Show details for ${card.dataset.company}`);
    });

    activeCard.classList.add('is-flipped');
    const toggle = activeCard.querySelector('.company-card-toggle');
    toggle?.setAttribute('aria-expanded', 'true');
    toggle?.setAttribute('aria-label', `Hide details for ${activeCard.dataset.company}`);
}

document.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse') {
        return;
    }

    const card = event.target.closest('.company-logo-card');
    if (card && !card.contains(event.relatedTarget)) {
        setActiveCompanyCard(card);
    }
});

document.addEventListener('pointerout', (event) => {
    if (event.pointerType !== 'mouse') {
        return;
    }

    const card = event.target.closest('.company-logo-card');
    if (!card || card.contains(event.relatedTarget)) {
        return;
    }

    card.classList.remove('is-flipped');
    const toggle = card.querySelector('.company-card-toggle');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', `Show details for ${card.dataset.company}`);
});

document.addEventListener('focusin', (event) => {
    const card = event.target.closest('.company-logo-card');
    if (card) {
        setActiveCompanyCard(card);
    }
});

document.addEventListener('focusout', (event) => {
    const card = event.target.closest('.company-logo-card');
    if (!card || card.contains(event.relatedTarget)) {
        return;
    }

    card.classList.remove('is-flipped');
    const toggle = card.querySelector('.company-card-toggle');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', `Show details for ${card.dataset.company}`);
});

document.addEventListener('click', (event) => {
    const toggle = event.target.closest('.company-card-toggle');
    if (!toggle) {
        return;
    }

    const logo = toggle.closest('.marquee-img-main');
    setActiveCompanyCard(logo);
});
