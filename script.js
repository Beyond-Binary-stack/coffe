const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloesButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener('click', () => {
    // Toggle mobile visibilty
    document.body.classList.toggle("show-mobile-menu");
});

// Close menu when close button is clicked  
menuCloesButton.addEventListener('click' , () => menuOpenButton.click());


// Close menu when nav-link is clicked 
navLinks.forEach(link => {
  link.addEventListener("click" , () => menuOpenButton.click());
});


// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor:true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //Responsive BreckPoints
    breakpoints: {
    0: {
        slidesPerView:1
    },
    768: {
        slidesPerView:2
    },
    1024: {
        slidesPerView:3
    }
    }

});
