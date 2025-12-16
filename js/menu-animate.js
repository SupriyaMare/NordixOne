var _closeNavi = function () {
  var timeBetween = 150;

  $("#main-navi-popup .page-preview-1").removeClass("active");

  $("#main-navi-popup .page-preview-2").removeClass("active");

  $("#main-navi-popup .page-preview-3").removeClass("active");

  $("#main-navi-popup .page-preview-4").removeClass("active");

  $("#main-navi-popup .page-preview-5").removeClass("active");

  $("#main-navi-popup .page-preview-6").removeClass("active");

  $("#main-navi-popup .bg-layer").removeClass("active");

  setTimeout(function () {
    $("#main-navi-popup").hide();
    $("#main-navi-popup").removeClass("active");
    $("#main-navigation .open-menu-link").removeClass("rotate-active");
  }, 1000);
};

var _handleNavigation = function () {
  $(document).on("click", "#main-navigation .open-menu-link", function (event) {
    if ($("#main-navi-popup").hasClass("active")) {
      _closeNavi();
    } else {
      $("#main-navi-popup").show();
      $("#main-navigation .open-menu-link").addClass("rotate-active");

      var timeBetween = 150;

      $("#main-navi-popup .page-preview-6").addClass("active");

      $("#main-navi-popup .page-preview-5").addClass("active");

      $("#main-navi-popup .page-preview-4").addClass("active");

      $("#main-navi-popup .page-preview-3").addClass("active");

      $("#main-navi-popup .page-preview-2").addClass("active");

      $("#main-navi-popup .page-preview-1").addClass("active");

      $("#main-navi-popup").addClass("active");

      $("#main-navi-popup .bg-layer").addClass("active");
    }
  });

  $(document).on("click", "#main-navi-popup .bg-layer", function (event) {
    _closeNavi();
  });

  $(document).on("click", "#main-navigation", function (event) {
    var _target = $(event.target);

    if (
      _target.hasClass("open-menu-link") == false &&
      _target.closest(".open-menu-link").length <= 0
    ) {
      if ($("#main-navi-popup").hasClass("active")) {
        _closeNavi();
      }
    }
  });

  var lastScrollTop = 0;
  
  // Function to handle scroll behavior
  function handleScrollBehavior() {
    if ($(window).width() < 992) return;
    var st = $(window).scrollTop();

    if (st > 100) {
      if (st > lastScrollTop) {
        if ($("#main-navi-popup").hasClass("active") == false) {
          $("#main-navigation").addClass("scrolled");

          $(".contact-us-fixed").addClass("scrolled");

          $(".panel-sticky-navi-scroll .content-wrap .text-wrap-navi").each(
            function (index, el) {
              $(this).removeClass("scrolled-neg");
            }
          );
        }
      } else {
        $("#main-navigation").removeClass("scrolled");

        $(".contact-us-fixed").removeClass("scrolled");

        $(".panel-sticky-navi-scroll .content-wrap .text-wrap-navi").each(
          function (index, el) {
            if (
              st >= $(this).offset().top - 5 &&
              st <= $(this).offset().top + 5
            ) {
              $(this).addClass("scrolled-neg");
            }
          }
        );
      }
      lastScrollTop = st;
    }

    //services navi
    $(".panel-sticky-navi-scroll .content-wrap .inner-content-wrap").each(
      function (index, el) {
        if (st > $(this).offset().top) {
          $(this).find(".text-wrap-navi").addClass("is-sticky");
        } else {
          $(this).find(".text-wrap-navi").removeClass("is-sticky");
          $(this).find(".text-wrap-navi").removeClass("scrolled-neg");
        }
      }
    );
  }
  
  // Set up scroll handlers for both native scroll and Lenis
  $(window).on("scroll", handleScrollBehavior);
  
  // Also hook into Lenis scroll if available
  if (typeof window.lenis !== 'undefined') {
    window.lenis.on('scroll', handleScrollBehavior);
  }
};

jQuery(window).on("load", function () {
  _handleNavigation();
});
