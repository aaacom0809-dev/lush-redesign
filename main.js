$(document).ready(function () {

    // Owl Carousel - All Things LUSH
    $('.card-slide').owlCarousel({
    center: true,
    items: 1,
    loop: true,
    margin: 24,
    stagePadding: window.innerWidth > 1024 ? 200 : 0,
    smartSpeed: 500,
    nav: false,
    dots: true,
    responsive: {
        0: {
            stagePadding: 0,
        },
        1025: {
            stagePadding: 200,
        }
    }
});

    // Owl Carousel - New Arrivals
    const $carousel = $('.newproduct-grid').owlCarousel({
        loop: false,
        nav: false,
        margin: 16,
        responsive: {
            0: {
                items: 1,
                dots: true,
            },
            769: {
                items: 5,
                dots: false,
            }
        }
    });

    $('.slider-prev').on('click', function () {
        $carousel.trigger('prev.owl.carousel');
    });

    $('.slider-next').on('click', function () {
        $carousel.trigger('next.owl.carousel');
    });


    $('.all-things-prev').on('click', function () {
        $('.card-slide').trigger('prev.owl.carousel');
    });

    $('.all-things-next').on('click', function () {
        $('.card-slide').trigger('next.owl.carousel');
    });


    const hamburger = document.getElementById('hamburger');
    const drawer = document.getElementById('drawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerClose = document.getElementById('drawerClose');

    hamburger.addEventListener('click', function () {
        drawer.classList.add('open');
        drawerOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    function closeDrawer() {
        drawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    drawerClose.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);

    document.querySelectorAll('.drawer-link').forEach(function (link) {
        link.addEventListener('click', closeDrawer);
    });

});


const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


window.addEventListener('DOMContentLoaded', function () {
    const txt = document.querySelector('.txt');
    const lineTxt = document.querySelector('.line-txt');
    if (txt) setTimeout(() => txt.classList.add('show'), 300);
    if (lineTxt) setTimeout(() => lineTxt.classList.add('show-line'), 1000);
});

// セクション全体の「文字が上がってくる」エフェクト
const textUpTargets = document.querySelectorAll('.reveal');

const textUpObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('text-up');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

textUpTargets.forEach(el => textUpObserver.observe(el));