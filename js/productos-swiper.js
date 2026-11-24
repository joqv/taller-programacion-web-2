// productos-swiper.js

const swiperProductos = new Swiper('.swiper-productos', {
    slidesPerView: 1,
    spaceBetween: 16,
    watchSlidesProgress: true,
    pagination: {
        el: '.productos-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.productos-button-next',
        prevEl: '.productos-button-prev',
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 16,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 16,
        },
    },
});