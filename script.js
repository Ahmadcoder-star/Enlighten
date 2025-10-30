var owl = $('.owl-carousel');
owl.owlCarousel({
    // items: 3,
    loop: true,
    margin: 10,
    autoplay: true,
    autoplayTimeout: 4000,
    smartSpeed: 2000,
    nav:true,
    dots: false,
    autoplayHoverPause: true,
    responsive: {
        0: {
            items: 1,
        },
        600: {
            items: 2,
        },
        1000: {
            items: 3,
        }
    }
});
$('.owl-prev').html('<i class="fa-solid fa-chevron-left"></i>');
$('.owl-next').html('<i class="fa-solid fa-chevron-right"></i>');


