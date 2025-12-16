//  document.addEventListener('click', event => {
//             if (!event.target.closest(swup.options.linkSelector)) {
//                 return
//             }

//             //check if device is touch and color bubble should be activated
//             if ($('body').hasClass('is-touch-device')) {
//                 if (_target.closest('.page-links').length > 0 || _target.hasClass('page-links') || _target.closest('.show-read-more-bubble').length > 0 || _target.hasClass('show-read-more-bubble')) {
//                     $('.color-bubble-outer').addClass('active');
//                     $('html').addClass('color-bubble-active');
//                 }
//             }

//         }, { capture: true });



//         var _checkIfIsAnimating = function () {
//             //function to check if there is currently a page-transition happening
//             if ($('html').hasClass('is-animating') || $('html').hasClass('is-changing') || $('html').hasClass('is-leaving') || $('html').hasClass('is-rendering')) {
//                 return true;
//             } else {
//                 return false;
//             }
//         }

//         function addcss(css, id) {
//             var head = document.getElementsByTagName('head')[0];
//             var s = document.createElement('style');
//             s.setAttribute('type', 'text/css');

//             s.classList.add(id);

//             if (s.styleSheet) {   // IE
//                 s.styleSheet.cssText = css;
//             } else {                // the world
//                 s.appendChild(document.createTextNode(css));
//             }
//             head.appendChild(s);
//         }


//         var _handleColorBubble = function () {
//           //change html state, so page transition changes depending on which link a user clicks
//           //state: color bubble transition
//           $(document).on('mouseenter', '.page-links', function(event) {
//             $('html').addClass('color-bubble-active');
//           });
        
//           $(document).on('mouseleave', '.page-links', function(event) {
//             if (_checkIfIsAnimating() == false) {
//               $('html').removeClass('color-bubble-active');  
//             }
//           });
        
//           $(document).on('mouseenter', '.show-read-more-bubble', function(event) {
//             $('html').addClass('color-bubble-active');
//           });
        
//           $(document).on('mouseleave', '.show-read-more-bubble', function(event) {
//             if (_checkIfIsAnimating() == false) {
//               $('html').removeClass('color-bubble-active');  
//             }
//           });
        
//           $(document).on('mouseenter', '.show-apply-bubble', function(event) {
//             $('html').addClass('color-bubble-active');
//           });
        
//           $(document).on('mouseleave', '.show-apply-bubble', function(event) {
//             if (_checkIfIsAnimating() == false) {
//               $('html').removeClass('color-bubble-active');  
//             }
//           });
        
//           //state: next-up
//           $(document).on('mouseenter', '.next-up', function(event) {
//             $('html').addClass('next-up-active');
//           });
        
//           $(document).on('mouseleave', '.next-up', function(event) {
//             if (_checkIfIsAnimating() == false) {
//               $('html').removeClass('next-up-active');  
//             }
//           });
        
//           //state: main-navi
//           $(document).on('mouseenter', '#main-navi-popup .page-preview', function(event) {
//             $('html').addClass('navi-page-preview-active');
        
//             var thisId = $(this).attr('data-id');
        
//             $('html').removeClass('navi-page-preview-active-1');
//             $('html').removeClass('navi-page-preview-active-2');
//             $('html').removeClass('navi-page-preview-active-3');
//             $('html').removeClass('navi-page-preview-active-4');
//             $('html').removeClass('navi-page-preview-active-5');
        
//             $('html').addClass('navi-page-preview-active-'+thisId);
//           });
        
//           $(document).on('mouseleave', '#main-navi-popup .page-preview', function(event) {
//             if (_checkIfIsAnimating() == false) {
//               $('html').removeClass('navi-page-preview-active');  
        
//               $('html').removeClass('navi-page-preview-active-1');
//               $('html').removeClass('navi-page-preview-active-2');
//               $('html').removeClass('navi-page-preview-active-3');
//               $('html').removeClass('navi-page-preview-active-4');
//               $('html').removeClass('navi-page-preview-active-5');
//             }
//           });
        
//           var posXBtn = 0
//           var posYBtn = 0
//           var posXImage = 0
//           var posYImage = 0
//           var mouseX = 0
//           var mouseY = 0
        
//           gsap.to({}, 0.0083333333, {
//             repeat: -1,
//             onRepeat: function() {
//               if($('.color-bubble-outer')) {
//                 posXBtn += (mouseX - posXBtn) / 5;
//                 posYBtn += (mouseY - posYBtn) / 5;
//                 gsap.set($('.color-bubble-outer'), {
//                   css: {
//                   left: posXBtn,
//                   top: posYBtn
//                   }
//                 });
//                 gsap.set($('.color-bubble-outer .center-wrap'), {
//                   css: {
//                   rotate: (mouseX - posXBtn) / 5
//                   }
//                 });
//               }
//             }
//           });
        
//           var allColorBubbleClasses = [ 'active-explore', 'active-reel', 'active-read-more', 'active-fullscreen',  'active-close-white', 'active-arrow-left', 'active-arrow-right'];
        
//           $(document).on('mousemove', function(event) {
//             var bubbleSize = $('.color-bubble-outer').outerWidth();
        
//             mouseX = event.pageX - bubbleSize/2;
//             mouseY = event.pageY - bubbleSize/2 - $(window).scrollTop() - 20;
        
//             //calc position of bubble next to mouse-cursor
//             var _target = $(event.target);
        
//             //remove "clicked" class if its done animating - clicked class hides entire bubble during page-transition
//             if (_checkIfIsAnimating() == false) {
//               $('.color-bubble-on-hover').removeClass('clicked');
//             }
        
//             //hide show depending on element and show different text/bubble depending on element
//             if (_target.hasClass('page-links') || _target.closest('.page-links').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);
//               }
        
//               $('.color-bubble-outer').addClass('active');
//             } else if (_target.hasClass('show-read-more-bubble') || _target.closest('.show-read-more-bubble').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-read-more') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               if ($('body').hasClass('is-touch-device') == false) {
//                 $('.color-bubble-outer').addClass('active-read-more');
        
//                 $('.color-bubble-outer').addClass('active');
        
//                 $('html').addClass('color-bubble-active');
//               }
//             } else if (_target.hasClass('show-click-bubble') || _target.closest('.show-click-bubble').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-click') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               if ($('body').hasClass('is-touch-device') == false) {
//                 $('.color-bubble-outer').addClass('active-click');
        
//                 $('.color-bubble-outer').addClass('active');
//               }
//             } else if (_target.hasClass('show-apply-bubble') || _target.closest('.show-apply-bubble').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-apply') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               if ($('body').hasClass('is-touch-device') == false) {
//                 $('.color-bubble-outer').addClass('active-apply');
        
//                 $('.color-bubble-outer').addClass('active');
//               }
//             } else if (_target.hasClass('next-up') || _target.closest('.next-up').length > 0 || _target.hasClass('show-explore-bubble') || _target.closest('.show-explore-bubble').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-explore') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               $('.color-bubble-outer').addClass('active-explore');
        
//               $('.color-bubble-outer').addClass('active');
//             } else if (_target.hasClass('video-wrap-show-reel') || _target.closest('.video-wrap-show-reel').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-reel') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               $('.color-bubble-outer').addClass('active-reel');
        
//               $('.color-bubble-outer').addClass('active');
//             } else if (_target.hasClass('show-fullscreen') || _target.closest('.show-fullscreen').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-fullscreen') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               $('.color-bubble-outer').addClass('active-fullscreen');
        
//               $('.color-bubble-outer').addClass('active');
//             } else if (_target.hasClass('show-bubble-close') || _target.closest('.show-bubble-close').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-close') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               $('.color-bubble-outer').addClass('active-close');
        
//               $('.color-bubble-outer').addClass('active');
//             } else if (_target.hasClass('show-bubble-close-white') || _target.closest('.show-bubble-close-white').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-close-white') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               $('.color-bubble-outer').addClass('active-close-white');
        
//               $('.color-bubble-outer').addClass('active');
//             } else if (_target.hasClass('show-bubble-arrow-right') || _target.closest('.show-bubble-arrow-right').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-arrow-right') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               $('.color-bubble-outer').addClass('active-arrow-right');
        
//               $('.color-bubble-outer').addClass('active');
//             } else if (_target.hasClass('show-bubble-arrow-left') || _target.closest('.show-bubble-arrow-left').length > 0) {
//               for (var i = 0; i < allColorBubbleClasses.length; i++) {
//                 if (allColorBubbleClasses[i] != 'active-arrow-left') {
//                   $('.color-bubble-outer').removeClass(allColorBubbleClasses[i]);  
//                 }
//               }
        
//               $('.color-bubble-outer').addClass('active-arrow-left');
        
//               $('.color-bubble-outer').addClass('active');
//             } else {
//               if (_checkIfIsAnimating() == false) {
//                 $('.color-bubble-outer').removeClass('active');
//               }
//             }
//           });
//         }
        
//         jQuery(window).on('load', function () {
//             console.log('js load');

//             _handleColorBubble();

//         });