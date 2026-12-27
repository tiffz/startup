$(document).ready(function(){       
   var scrollStart = 0;
   var startChange = $('#cover-heading');
   var offset = startChange.offset();

   // The phone menu needs a solid bar behind it, whatever the seed picked.
   var menuOpen = false;

   function checkScroll() { 
    scrollStart = $(document).scrollTop();
    if(menuOpen || scrollStart > offset.top) {
        $("#navigation").removeClass("top");
        $("#navigation").addClass("scrolled");
        $("#navigation").css("background-color", accent.setAlpha(1).rgba());
        $("#navigation a, .nav-toggle").css("color", "#fff");
     } else {
        $("#navigation").removeClass("scrolled");
        $("#navigation").addClass("top");
        $("#navigation").css("background-color", navTop);
        $("#navigation a, .nav-toggle").css("color", topColor);
     }
   }

   checkScroll();

   $("#nav-links").on("show.bs.collapse", function () {
     menuOpen = true;
     checkScroll();
   }).on("hidden.bs.collapse", function () {
     menuOpen = false;
     checkScroll();
   });
   $("#nav-links a").click(function () {
     if (menuOpen) {
       $("#nav-links").collapse("hide");
     }
   });

   if (startChange.length) {
	   $(document).scroll(checkScroll);
   }
  $("#body").css("display", "block");

  // Every seed has its own words and fonts, so no fixed size suits them all.
  // Shrink these until their longest word fits, and again once fonts load.
  function fitAll() {
    $("#cover-heading, #logo, .sponsor").each(function () {
      fitText(this);
    });
  }
  fitAll();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitAll);
  }
  var lastWidth = $(window).width();
  $(window).resize(function () {
    // Phones fire resize when the address bar hides; only width matters.
    if ($(window).width() !== lastWidth) {
      lastWidth = $(window).width();
      fitAll();
    }
  });
});

function fitText(el) {
  if (el.fitBase === undefined) {
    el.fitBase = el.style.fontSize;
  }
  el.style.fontSize = el.fitBase;
  var size = parseFloat(window.getComputedStyle(el).fontSize);
  while (el.scrollWidth > el.clientWidth + 1 && size > 16) {
    size -= 1;
    el.style.fontSize = size + "px";
  }
}
