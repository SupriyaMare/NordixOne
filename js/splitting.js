// USING SPLITTING.JS
window.addEventListener("load", function () {
  let splitWords = function (selector) {
    var elements = document.querySelectorAll(selector);

    elements.forEach(function (el) {
      el.dataset.splitText = el.textContent;
      el.innerHTML = el.textContent
        .split(/\s/)
        .map(function (word) {
          return word
            .split("-")
            .map(function (word) {
              return '<span class="word">' + word + "</span>";
            })
            .join('<span class="hyphen">-</span>');
        })
        .join('<span class="whitespace"> </span>');
    });
  };

  let splitLines = function (selector) {
    var elements = document.querySelectorAll(selector);

    splitWords(selector);

    elements.forEach(function (el) {
      var lines = getLines(el);

      var wrappedLines = "";
      lines.forEach(function (wordsArr) {
        wrappedLines += '<span class="line"><span class="words">';
        wordsArr.forEach(function (word) {
          wrappedLines += word.outerHTML;
        });
        wrappedLines += "</span></span>";
      });
      el.innerHTML = wrappedLines;
    });
  };

  let getLines = function (el) {
    var lines = [];
    var line;
    var words = el.querySelectorAll("span");
    var lastTop;
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      if (word.offsetTop != lastTop) {
        // Don't start with whitespace
        if (!word.classList.contains("whitespace")) {
          lastTop = word.offsetTop;

          line = [];
          lines.push(line);
        }
      }
      line.push(word);
    }
    return lines;
  };

  // splitLines(".reveal-text");
  // splitLines(".new-reveal-text");

  let revealText = document.querySelectorAll(".reveal-text");
  let newRevealText = document.querySelectorAll(".new-reveal-text");

  gsap.registerPlugin(ScrollTrigger);
  let revealLines = revealText.forEach((element) => {
    // Check if element has been split into words, if not animate the element directly
    const lines = element.querySelectorAll(".words");
    const target = lines.length > 0 ? lines : element;

    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        toggleActions: "play none none none",
        start: "top 85%",
      },
    });
    tl.set(element, { autoAlpha: 1 });
    tl.from(target, 0.8, {
      y: lines.length > 0 ? "100%" : 50,
      opacity: 0,
      ease: Power3.out,
      stagger: lines.length > 0 ? 0.1 : 0,
      delay: 0.1,
    });
  });

  gsap.registerPlugin(ScrollTrigger);
  let newRevealLines = newRevealText.forEach((element) => {
    // Check if element has been split into words, if not animate the element directly
    const lines = element.querySelectorAll(".words");
    const target = lines.length > 0 ? lines : element;

    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        toggleActions: "play none none none",
        start: "top 85%",
      },
    });
    tl.set(element, { autoAlpha: 1 });
    tl.from(target, 0.8, {
      y: lines.length > 0 ? "100%" : 50,
      opacity: 0,
      ease: Power3.out,
      stagger: lines.length > 0 ? 0.1 : 0,
      delay: 0.1,
    });
  });
});
