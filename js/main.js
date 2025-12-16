let scrollPosition = 0;

// Prevent scroll event handler
function preventScroll(e) {
  e.preventDefault();
  e.stopPropagation();
  return false;
}

function lockScroll() {
  // Use event prevention instead of position manipulation
  document.addEventListener("wheel", preventScroll, { passive: false });
  document.addEventListener("touchmove", preventScroll, { passive: false });
  document.addEventListener(
    "keydown",
    function (e) {
      // Prevent arrow keys, space, page up/down
      if ([32, 33, 34, 35, 36, 37, 38, 39, 40].indexOf(e.keyCode) > -1) {
        e.preventDefault();
      }
    },
    false
  );
}

function unlockScroll() {
  // Remove event listeners
  document.removeEventListener("wheel", preventScroll, { passive: false });
  document.removeEventListener("touchmove", preventScroll, { passive: false });
  document.removeEventListener("keydown", preventScroll, false);
}

(function ($) {
  "use strict";

  // Spinner
  var spinner = function () {
    setTimeout(function () {
      if ($("#spinner").length > 0) {
        $("#spinner").removeClass("show");
      }
    }, 1);
  };
  spinner();

  // Initiate the AOS
  AOS.init({
    duration: 1200,
    once: false,
  });

  // Fixed Navbar
  $(window).scroll(function () {
    if ($(window).width() >= 992) {
      if ($(this).scrollTop() > 100) {
        $("#main-navigation").addClass("bg-dark shadow");
      } else {
        $("#main-navigation").removeClass("bg-dark shadow");
      }
    } else {
      if ($(this).scrollTop() > 100) {
        $("#main-navigation").addClass("bg-dark shadow").css("top", 0);
      } else {
        $("#main-navigation").removeClass("bg-dark shadow").css("top", 0);
      }
    }
  });

  // Remove the back to top button functionality
  // $(window).scroll(function () {
  //     if ($(this).scrollTop() > 300) {
  //         $('.back-to-top').fadeIn('slow');
  //     } else {
  //         $('.back-to-top').fadeOut('slow');
  //     }
  // });
  // $('.back-to-top').click(function () {
  //     $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
  //     return false;
  // });

  $(document).ready(function () {
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 100) {
        $(".back-to-top").fadeIn();
      } else {
        $(".back-to-top").fadeOut(200);
      }
    });

    $(".back-to-top").on("click", function (e) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: 0 }, 0);
    });
  });

  // Causes progress
  $(".causes-progress").waypoint(
    function () {
      $(".progress .progress-bar").each(function () {
        $(this).css("width", $(this).attr("aria-valuenow") + "%");
      });
    },
    { offset: "80%" }
  );

  // Testimonials carousel
  $(".testimonial-carousel").owlCarousel({
    autoplay: false,
    smartSpeed: 1000,
    center: true,
    dots: false,
    loop: true,
    nav: true,
    navText: [
      '<i class="bi bi-arrow-left"></i>',
      '<i class="bi bi-arrow-right"></i>',
    ],
    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
    },
  });

  // Home Banner Text Slider
  var owl = $(".homebanner-slider");
  owl.owlCarousel({
    items: 1,
    smartSpeed: 1000,
    margin: 10,
    loop: false,
    nav: false,
    autoplay: false,
    dots: true,
  });

  // Home Client Slider
  var clientSlider = $(".homeclient-slider");
  clientSlider.owlCarousel({
    items: 10,
    margin: 30,
    dots: false,
    loop: true,
    stagePadding: 10,
    autoplay: true,
    autoplaySpeed: 5000,
    autoplayTimeout: 5000,
    autoplayHoverPause: true,
    slideTransition: "linear",
    nav: false,
    responsiveClass: true,
    responsive: {
      0: {
        items: 4,
        margin: 5,
        stagePadding: 0,
        nav: false,
      },
      480: {
        items: 4,
        margin: 5,
        stagePadding: 0,
        nav: false,
      },
      768: {
        items: 4,
        margin: 15,
        nav: false,
      },
      991: {
        items: 5,
        nav: false,
      },
      1200: {
        items: 10,
        nav: false,
      },
    },
  });

  // Testimonial Slider
  var testiSlider = $(".testimonial-slider");
  testiSlider.owlCarousel({
    items: 4,
    // smartSpeed: 1000,
    margin: 10,
    loop: true,
    // nav: true,
    // navText: [
    //   '<span class="nav-btn prev-slide">&#10094;</span>',
    //   '<span class="nav-btn next-slide">&#10095;</span>',
    // ],
    autoplay: false,
    dots: true,
    // autoWidth: true,
    center: true,
    // autoplaySpeed: 2200,
    // autoplayTimeout: 2200,
    // autoplayHoverPause: true,
    // slideTransition: "linear",
  });

  // Bxslider Vertical Text Slider

  $(".bxslider.vtext-slider").bxSlider({
    mode: "vertical",
    pager: false,
    controls: false,
    infiniteLoop: true,
    auto: true,
    speed: 200,
    pause: 2000,
  });

  // About Slider
  var owl = $(".about-slider").owlCarousel({
    items: 12,
    smartSpeed: 1000,
    margin: 10,
    loop: true,
    nav: false,
    autoplay: true,
    dots: true,
    // autoWidth: true,
    center: true,
    autoplaySpeed: 1800,
    autoplayTimeout: 2200,
    autoplayHoverPause: true,
    responsiveRefreshRate: 100,
    // slideTransition: "linear",
    responsive: {
      0: { items: 1 }, // mobile: 1 big image
      600: { items: 3 }, // tablet: 4 items (larger)
      1000: { items: 4 }, // desktop: 5 items (larger)
    },
  });

  // Force autoplay to resume after hover out (fix)
  owl.on("mouseleave", function () {
    owl.trigger("play.owl.autoplay", [1800]);
  });

  var peopleOwl = $(".people-slider").owlCarousel({
    loop: true,
    dots: true,
    margin: 10,
    autoWidth: true,
    autoplayHoverPause: true,
    nav: false,
    items: 12, // Adjust the number of items to display
    autoplay: true,
    center: true, // Time between each slide (in milliseconds)
    autoplaySpeed: 3000, // Speed of autoplay transition (in milliseconds)
    autoplayTimeout: 3000,
    smartSpeed: 3000,
    slideTransition: "linear",
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 3,
      },
      1000: {
        items: 4,
      },
    },
  });

  peopleOwl.on("mouseleave", function () {
    peopleOwl.trigger("play.peopleOwl.autoplay", [1800]);
  });

  //separate slider for events in career page
  var thiranEventSlider = $(".thiran-event-slider").owlCarousel({
    items: 6,
    smartSpeed: 1000,
    margin: 10,
    loop: true,
    nav: false,
    autoplay: true,
    dots: true,
    autoWidth: true,
    center: true,
    autoplaySpeed: 5500,
    autoplayTimeout: 5500,
    autoplayHoverPause: true,
    slideTransition: "linear",
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 6,
      },
    },
  });

  // Event Slider
  var owl = $(".event-slider").owlCarousel({
    items: 6,
    smartSpeed: 1000,
    margin: 20,
    loop: true,
    nav: false,
    autoplay: false,
    dots: true,
    autoWidth: true,
    autoplaySpeed: 2000,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    slideTransition: "linear",
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 6,
      },
    },
  });

  // Section Overlay
  gsap.registerPlugin(ScrollTrigger);
  let panels = gsap.utils.toArray(".overlay-section");
  let tops = panels.map((panel) =>
    ScrollTrigger.create({ trigger: panel, start: "top top" })
  );

  panels.forEach((panel, i) => {
    ScrollTrigger.create({
      trigger: panel,
      start: () =>
        panel.offsetHeight < window.innerHeight ? "top top" : "bottom bottom",
      pin: true,
      pinSpacing: false,
    });
  });

  // career carousel
  $(document).ready(function () {
    $(".peoples-carousel").owlCarousel({
      items: 4,
      margin: 30,
      dots: true,
      loop: true,
      nav: true,
      navText: [
        '<i class="bi bi-arrow-left"></i>',
        '<i class="bi bi-arrow-right"></i>',
      ],
      responsiveClass: true,
      responsive: {
        0: {
          items: 1,
          nav: false,
        },
        480: {
          items: 2,
          nav: false,
        },
        768: {
          items: 3,
          nav: false,
        },
        991: {
          items: 4,
          nav: false,
        },
      },
    });
  });

  // Comment out or remove the snap configuration
  // ScrollTrigger.create({
  //     snap: {
  //         snapTo: (progress, self) => {
  //             let panelStarts = tops.map(st => st.start);
  //             let snapScroll = gsap.utils.snap(panelStarts, self.scroll());
  //             return gsap.utils.normalize(0, ScrollTrigger.maxScroll(window), snapScroll);
  //         },
  //         duration: 0.5
  //     }
  // });

  // Index animations
  gsap.from(".index-head-1", {
    scrollTrigger: {
      trigger: ".index-head-1",
      toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 50,
    // duration: 0.8,
  });

  gsap.from(".index-head-2", {
    scrollTrigger: {
      trigger: ".index-head-2",
      toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: 0.2,
  });

  gsap.from(".index-head-3", {
    scrollTrigger: {
      trigger: ".index-head-3",
      toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: 0.2,
  });

  // gsap.from(".question-head-1", {
  //   scrollTrigger: {
  //     trigger: ".question-head-1",
  //     toggleActions: "play reverse play reverse",
  //   },
  //   opacity: 0,
  //   y: 50,
  //   duration: 0.2,
  // });

  // gsap.from(".question-head-2", {
  //   scrollTrigger: {
  //     trigger: ".question-head-2",
  //     toggleActions: "play reverse play reverse",
  //   },
  //   opacity: 0,
  //   y: 50,
  //   duration: 0.3,
  //   // delay: 0.2,
  // });

  // gsap.from(".question-head-3", {
  //   scrollTrigger: {
  //     trigger: ".question-head-3",
  //     toggleActions: "play reverse play reverse",
  //   },
  //   opacity: 0,
  //   y: 50,
  //   duration: 0.4,
  //   // delay: 0.2,
  // });
})(jQuery);

$(document).ready(function () {
  // Contact Form - Bootstrap Modal
  function disableScrollTriggers() {
    if (window.ScrollTrigger) {
      ScrollTrigger.getAll().forEach((trigger) => trigger.disable(false, true));
    }
  }
  function enableScrollTriggers() {
    if (window.ScrollTrigger) {
      ScrollTrigger.getAll().forEach((trigger) => trigger.enable());
    }
  }
  $(".contactusModal, .contactUsBSModal").on("click", function () {
    // disableScrollTriggers();
    const modalTitle = $(this).data("modal-title");
    $("#job-title-text").text(modalTitle);
    $("#contactUsBSModal").modal("show");
  });

  // Bootstrap modal events
  $("#contactModal").on("hidden.bs.modal", function () {
    // unlockScroll();
    // enableScrollTriggers();
  });

  $("#contactModal").on("show.bs.modal", function () {
    // lockScroll();
    // disableScrollTriggers();
  });

  // Contact Us Modal - Prevent page jumping while keeping modal scrollable
  let scrollPosition = 0;
  
  $("#contactUsBSModal").on("show.bs.modal", function () {
    scrollPosition = $(window).scrollTop();
    $('body').addClass('modal-open-custom');
  });

  $("#contactUsBSModal").on("hidden.bs.modal", function () {
    $('body').removeClass('modal-open-custom');
    $(window).scrollTop(scrollPosition);
  });

  // Careers
  $(
    ".careersPopupModal.dialogs-wrapper, .careersPopupModal .dialogs-overlay, .careersPopupModal .contacts__section"
  ).removeClass("js--active");
  $("#careersModal").on("click", function () {
    $(
      ".careersPopupModal .dialogs-overlay, .careersPopupModal.dialogs-wrapper"
    ).removeClass("js--hidden");
    $(
      " .careersPopupModal.dialogs-wrapper, .dialogs-overlay, .careersPopupModal .contacts__section"
    ).addClass("js--active");
  });

  $(".careersPopupModal .close-btn").on("click", function () {
    $(
      ".careersPopupModal .dialogs-overlay, .careersPopupModal.dialogs-wrapper"
    ).addClass("js--hidden");
    $(
      ".careersPopupModal .dialogs-wrapper, .dialogs-overlay,  .careersPopupModal .contacts__section"
    ).removeClass("js--active");
  });

  // Quiz

  $(".owl-carousel").owlCarousel({
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: false,
  });

  $(
    ".quizPopupModal.dialogs-wrapper, .quizPopupModal .dialogs-overlay, .quizPopupModal .contacts__section"
  ).removeClass("js--active");
  $(".owl-carousel").on("click", "#quizModal", function () {
    lockScroll();
    $(
      ".quizPopupModal .dialogs-overlay, .quizPopupModal.dialogs-wrapper"
    ).removeClass("js--hidden");
    $(
      " .quizPopupModal.dialogs-wrapper, .dialogs-overlay, .quizPopupModal .contacts__section"
    ).addClass("js--active");
  });

  // $(".owl-carousel").owlCarousel({
  //   loop: true,
  // });

  $(".quizPopupModal .close-btn").on("click", function () {
    unlockScroll();
    $(
      ".quizPopupModal .dialogs-overlay, .quizPopupModal.dialogs-wrapper"
    ).addClass("js--hidden");
    $(
      ".quizPopupModal .dialogs-wrapper, .dialogs-overlay,  .quizPopupModal .contacts__section"
    ).removeClass("js--active");
  });

  // Hide all modals initially
  $(".dialogs-wrapper, .dialogs-overlay, .contacts__section").removeClass(
    "js--active"
  );

  // Show Maximo World Modal on button click
  $(".owl-carousel").on("click", "#maximoModal", function () {
    lockScroll();
    $(
      ".maximoPopupModal .dialogs-overlay, .maximoPopupModal.dialogs-wrapper"
    ).removeClass("js--hidden");
    $(
      ".maximoPopupModal.dialogs-wrapper, .dialogs-overlay, .maximoPopupModal .contacts__section"
    ).addClass("js--active");
  });

  // Close button functionality for Maximo World Modal
  $(".maximoPopupModal .close-btn").on("click", function () {
    unlockScroll();
    $(
      ".maximoPopupModal .dialogs-overlay, .maximoPopupModal.dialogs-wrapper"
    ).addClass("js--hidden");
    $(
      ".maximoPopupModal.dialogs-wrapper, .dialogs-overlay, .maximoPopupModal .contacts__section"
    ).removeClass("js--active");
  });

  // // Initialize the owl carousel
  // $(".owl-carousel").owlCarousel({
  //   loop: true,
  // });

  // Hide all modals initially
  $(".dialogs-wrapper, .dialogs-overlay, .contacts__section").removeClass(
    "js--active"
  );

  // Show Maximo World Modal on button click
  $(".owl-carousel").on("click", "#explGenAiModal", function () {
    lockScroll();
    $(
      ".explGenAiPopupModal .dialogs-overlay, .explGenAiPopupModal.dialogs-wrapper"
    ).removeClass("js--hidden");
    $(
      ".explGenAiPopupModal.dialogs-wrapper, .dialogs-overlay, .explGenAiPopupModal .contacts__section"
    ).addClass("js--active");
  });

  // Close button functionality for Maximo World Modal
  $(".explGenAiPopupModal .close-btn").on("click", function () {
    unlockScroll();
    $(
      ".explGenAiPopupModal .dialogs-overlay, .explGenAiPopupModal.dialogs-wrapper"
    ).addClass("js--hidden");
    $(
      ".explGenAiPopupModal.dialogs-wrapper, .dialogs-overlay, .explGenAiPopupModal .contacts__section"
    ).removeClass("js--active");
  });

  // // Initialize the owl carousel
  // $(".owl-carousel").owlCarousel({
  //   loop: true,
  // });

  // Hide all modals initially
  $(".dialogs-wrapper, .dialogs-overlay, .contacts__section").removeClass(
    "js--active"
  );

  // Show Maximo World Modal on button click
  $(".owl-carousel").on("click", "#meamugModal", function () {
    lockScroll();
    $(
      ".meamugPopupModal .dialogs-overlay, .meamugPopupModal.dialogs-wrapper"
    ).removeClass("js--hidden");
    $(
      ".meamugPopupModal.dialogs-wrapper, .dialogs-overlay, .meamugPopupModal .contacts__section"
    ).addClass("js--active");
  });

  // Close button functionality for Maximo World Modal
  $(".meamugPopupModal .close-btn").on("click", function () {
    unlockScroll();
    $(
      ".meamugPopupModal .dialogs-overlay, .meamugPopupModal.dialogs-wrapper"
    ).addClass("js--hidden");
    $(
      ".meamugPopupModal.dialogs-wrapper, .dialogs-overlay, .meamugPopupModal .contacts__section"
    ).removeClass("js--active");
  });

  // // Initialize the owl carousel
  // $(".owl-carousel").owlCarousel({
  //   loop: true,
  // });

  // Story
  $(
    ".storyPopupModal.dialogs-wrapper, .storyPopupModal .dialogs-overlay, .storyPopupModal .contacts__section"
  ).removeClass("js--active");
  $("#storyModal").on("click", function () {
    $(
      ".storyPopupModal .dialogs-overlay, .storyPopupModal.dialogs-wrapper"
    ).removeClass("js--hidden");
    $(
      " .storyPopupModal.dialogs-wrapper, .dialogs-overlay, .storyPopupModal .contacts__section"
    ).addClass("js--active");
  });

  $(".storyPopupModal .close-btn").on("click", function () {
    $(
      ".storyPopupModal .dialogs-overlay, .storyPopupModal.dialogs-wrapper"
    ).addClass("js--hidden");
    $(
      ".storyPopupModal .dialogs-wrapper, .dialogs-overlay,  .storyPopupModal .contacts__section"
    ).removeClass("js--active");
  });
  $(".card1").on("click", function () {
    window.location.href = "product-eam.html";
  });
  $(".card2").on("click", function () {
    window.location.href = "T-EAM.html";
  });
  $(".card3").on("click", function () {
    $("#contactUsBSModal").modal("show");
  });
  $(".card4").on("click", function () {
    window.location.href = "product-app.html";
  });

  $(".success1").on("click", function () {
    window.location.href = "success-stories-inner.html";
  });
  $(".success2").on("click", function () {
    window.location.href = "success-stories-inner.html";
  });
  $(".success3").on("click", function () {
    window.location.href = "success-stories-inner.html";
  });
  $(".success4").on("click", function () {
    window.location.href = "success-stories-inner.html";
  });
  $(".success5").on("click", function () {
    window.location.href = "success-stories-inner.html";
  });
  $(".success6").on("click", function () {
    window.location.href = "success-stories-inner.html";
  });

  $(".show-click-bubble").on("click", function () {
    let peopleSlider = $(".people-slider");

    $(".people-slider .item").on("click", function () {
      peopleSlider.trigger("stop.owl.autoplay");
    });

    lockScroll && lockScroll();
    var modalId = $(this).data("modal");
    $(
      "#" +
        modalId +
        ", #" +
        modalId +
        " .dialogs-overlay, #" +
        modalId +
        " .contacts__section"
    )
      .removeClass("js--hidden")
      .addClass("js--active");
  });

  // Function to close the modal when the close button is clicked
  $(".close-btn").on("click", function () {
    let peopleSlider = $(".people-slider");
    peopleSlider.trigger("play.owl.autoplay");

    unlockScroll && unlockScroll();
    $(this)
      .closest(".storyPopupModal")
      .removeClass("js--active")
      .addClass("js--hidden");
  });

  // Function to close the modal when the overlay is clicked
  $(".dialogs-overlay").on("click", function () {
    let peopleSlider = $(".people-slider");

    peopleSlider.trigger("play.owl.autoplay");

    unlockScroll && unlockScroll();

    $(this)
      .closest(".storyPopupModal")
      .removeClass("js--active")
      .addClass("js--hidden");
  });
});

$(document).ready(function () {
  let aboutSlider = $(".about-slider");

  $(".about-slider .item a").on("click", function () {
    aboutSlider.trigger("stop.owl.autoplay");
  });

  // Lightbox2 also closes when clicking the overlay
  $(".lb-close, .lightboxOverlay").on("click", function () {
    aboutSlider.trigger("play.owl.autoplay");
  });

  $(document).keyup(function (e) {
    if (e.keyCode === 27) {
      aboutSlider.trigger("play.owl.autoplay");
    }
  });
});

$(document).ready(function () {
  let eventSlider = $(".event-slider");
  $(".event-slider .item").on("click", function () {
    eventSlider.trigger("stop.owl.autoplay");
  });

  $(".close-btn").on("click", function () {
    eventSlider.trigger("play.owl.autoplay");
  });
});

// $(document).ready(function () {
//   $(".scroll-to-open-positions").on("click", function (e) {
//     e.preventDefault();

//     window.location.href = "#open-positions";
//     // const target = document.getElementById("#open-positions");
//     // if (target) {
//     //   target.scrollIntoView({ behavior: 'smooth' });
//     // }

//     // setTimeout(() => {
//     //   history.replaceState(null, '', window.location.pathname + window.location.search);
//     // }, 1000);
//   });
// });

$(document).ready(function () {
  $(".list-group-item.contactusModal").on("click", function () {
    const jobTitle = $(this).data("modal-title");
    $("#job-role-text").html(`<strong>${jobTitle}</strong>`);
  });
});
