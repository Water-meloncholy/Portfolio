/* This code is not required for the animation. This is only needed for the repeatation */

$(function(){
	$('.repeat').click(function(){
    	var classes =  $(this).parent().attr('class');
        $(this).parent().attr('class', 'animate');
        var indicator = $(this);
        setTimeout(function(){ 
        	$(indicator).parent().addClass(classes);
        }, 20);
    });
});

/*slideshow animation stuff*/
var slideIndex = 0;
var timer1, timer;
var slides = document.getElementsByClassName("mySlides");
var dots = document.getElementsByClassName("dot");

function showSlides() {//called by automatic slideshow
    clearTimeout(timer1);//clear previously set timer 

    //clear styles
    for (var i = 0; i < slides.length; i++)
        slides[i].style.display = "none";           
    for (var i = 0; i < dots.length; i++) 
        dots[i].className = dots[i].className.replace(" active", "");
    
    //reset slideIndex
    if (++slideIndex == slides.length)
        slideIndex = 0;

    //reset styles
    slides[slideIndex].style.display = "block"; 
    dots[slideIndex].className += " active";
    
    //reset timer
    timer1 = setTimeout(showSlides, 15000);
}

function showSlide(n) {//called when user manually choose particular slide
    //clear previously set timers
    clearTimeout(timer1);
    clearTimeout(timer);

    //clear styles
    for (var i = 0; i < slides.length; i++) 
        slides[i].style.display = "none";
    for (var i = 0; i < dots.length; i++) 
        dots[i].className = dots[i].className.replace(" active", "");

    //reset slideIndex
    if (n == slides.length)
        slideIndex = 0; 
    if (n < 0)
        slideIndex = slides.length;

    //reset styles
    slides[slideIndex].style.display = "block"; 
    dots[slideIndex].className += " active";

    //reset timer for automatic slideshow
    timer = setTimeout(showSlides, 10000);
}

function myFunction(imgs) {
    // Get the expanded image
    var expandImg = document.getElementById("expandedImg");
    // Get the image text
    var imgText = document.getElementById("imgtext");
    // Use the same src in the expanded image as the image being clicked on from the grid
    expandImg.src = imgs.src;
    // Use the value of the alt attribute of the clickable image as text inside the expanded image
    imgText.innerHTML = imgs.alt;
    // Show the container element (hidden with CSS)
    expandImg.parentElement.style.display = "block";
  }




  var slideIndex = 1;
  showDivs(slideIndex);
  
  function plusDivs(n) {
    showDivs(slideIndex += n);
  }
  
  function currentDiv(n) {
    showDivs(slideIndex = n);
  }
  
  function showDivs(n) {
    var i;
    var x = document.getElementsByClassName("mySlides");
    var dots = document.getElementsByClassName("demo");
    if (n > x.length) {slideIndex = 1}
    if (n < 1) {slideIndex = x.length}
    for (i = 0; i < x.length; i++) {
      x[i].style.display = "none";  
    }
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" w3-white", "");
    }
    x[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " w3-white";
  }






  var slideIndex = 0;
  var timer1, timer;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  
  function showSlides() {//called by automatic slideshow
      clearTimeout(timer1);//clear previously set timer 
  
      //clear styles
      for (var i = 0; i < slides.length; i++)
          slides[i].style.display = "none";           
      for (var i = 0; i < dots.length; i++) 
          dots[i].className = dots[i].className.replace(" active", "");
      
      //reset slideIndex
      if (++slideIndex == slides.length)
          slideIndex = 0;
  
      //reset styles
      slides[slideIndex].style.display = "block"; 
      dots[slideIndex].className += " active";
      
      //reset timer
      timer1 = setTimeout(showSlides, 15000);
  }
  
  function showSlide(n) {//called when user manually choose particular slide
      //clear previously set timers
      clearTimeout(timer1);
      clearTimeout(timer);
  
      //clear styles
      for (var i = 0; i < slides.length; i++) 
          slides[i].style.display = "none";
      for (var i = 0; i < dots.length; i++) 
          dots[i].className = dots[i].className.replace(" active", "");
  
      //reset slideIndex
      if (n == slides.length)
          slideIndex = 0; 
      if (n < 0)
          slideIndex = slides.length;
  
      //reset styles
      slides[slideIndex].style.display = "block"; 
      dots[slideIndex].className += " active";
  
      //reset timer for automatic slideshow
      timer = setTimeout(showSlides, 10000);
  }
  
  function myFunction(imgs) {
      // Get the expanded image
      var expandImg = document.getElementById("expandedImg");
      // Get the image text
      var imgText = document.getElementById("imgtext");
      // Use the same src in the expanded image as the image being clicked on from the grid
      expandImg.src = imgs.src;
      // Use the value of the alt attribute of the clickable image as text inside the expanded image
      imgText.innerHTML = imgs.alt;
      // Show the container element (hidden with CSS)
      expandImg.parentElement.style.display = "block";
    }
  
  
  
  
  
  
    function drop(element) {
      const dropdown = document.getElementsByClassName("dropdown-content")[element];
  
      const button = document.getElementsByClassName("dropdown-btn")[element];
      
      if (dropdown.classList.contains("hide")) {
          dropdown.classList.remove("hide");
          button.classList.add("button-changes");
      } else {
          dropdown.classList.add("hide");
          button.classList.remove("button-changes");
      }
  }
  
  function dropschedule() {
      const content = document.getElementById("scheduledetails");
  
      const cardrow = document.getElementsByClassName("cardrow")[0];
  
      if (content.classList.contains("showdetails")) {
          content.classList.remove("showdetails");
          cardrow.classList.remove("add-to-cardrow");
      } else {
          content.classList.add("showdetails");
          cardrow.classList.add("add-to-cardrow");
      }
  }
  
  
  // Track how far they've scrolled to the right in px
  let scrollDistance = 0;
  
  const cardRawWidth = 360;
  const cardMargin = 80;
  // Effective width of each card: width + margin (in px)
  const cardWidth = 440;
  
  // How far they're allowed to scroll to the right
  let extraDistance = 0;
  // How many cards there are
  let cards;
  
  // The number of pixels after the second-to-last card
  // These are scrolled instead of a full scroll
  let leftover = 0;
  
  let loaded = false;
  let mobile = false;
  
  function OnLoad() {
      cards = document.getElementsByClassName("card").length;
  
      loaded = true;
      
      MaxScrollDistance();
  }
  
  window.onresize = MaxScrollDistance;
  
  function moveCards(distance) {
      cards = document.getElementsByClassName("card");
  
      for (i = 0; i < cards.length; i++) {
          let card = cards[i];
  
          if (mobile) {
              card.style = "transform: translateY(-" + distance + "px);";
          } else {
              card.style = "transform: translateX(-" + distance + "px);";
          }
      }
  }
  
  function left() {
      if (scrollDistance > 0) {
          if (leftover > 0) {
              scrollDistance -= leftover;
  
              leftover = 0;
          } else {
              scrollDistance -= cardWidth;
          }
          
          if (scrollDistance <= 0) {
              scrollDistance = 0;
  
              const arrow = document.getElementsByClassName("arrow")[0];
  
              arrow.style = "filter: invert(69%) sepia(25%) saturate(0%) hue-rotate(212deg) brightness(84%) contrast(93%); cursor: default;";
          }
  
          // const cardRow = document.getElementsByClassName("cardrow")[0];
          // cardRow.style = "transform: translateX(-" + scrollDistance + "px);";
          moveCards(scrollDistance);
          
          if (scrollDistance < extraDistance) {
              const arrow = document.getElementsByClassName("arrow")[1];
  
              arrow.style = "filter: none; cursor: pointer;";
          }
      }
  }
  
  function right() {
      if (scrollDistance < extraDistance) {
          scrollDistance += cardWidth;
          if (scrollDistance > extraDistance) {
              const amountTooMuch = scrollDistance - extraDistance;
              leftover = cardWidth - amountTooMuch;
              
              scrollDistance = extraDistance;
  
              const arrow = document.getElementsByClassName("arrow")[1];
  
              arrow.style = "filter: invert(69%) sepia(25%) saturate(0%) hue-rotate(212deg) brightness(84%) contrast(93%); cursor: default;";
          }
  
          // const cardRow = document.getElementsByClassName("cardrow")[0];
          // cardRow.style = "transform: translateX(-" + scrollDistance + "px);";
          moveCards(scrollDistance);
          
          if (scrollDistance > 0) {
              const arrow = document.getElementsByClassName("arrow")[0];
  
              arrow.style = "filter: none; cursor: pointer;";
          }
      }
  }
  
  function MaxScrollDistance() {
      if (loaded) {
          const screenSizePX = window.innerWidth;
  
          if (screenSizePX < 700) {
              mobile = true;
          } else {
              mobile = false;
          }
      
          const totalDistance = (cards * cardWidth) - cardMargin + 50;
  
          const cardRowWidthVW = 0.905;
          let extra = totalDistance - (screenSizePX * cardRowWidthVW);
  
          if (extra <= 0) {
              // Cards don't overflow
  
              extra = 0;
              scrollDistance = 0;
  
              const cardRow = document.getElementsByClassName("cardrow")[0];
              cardRow.style = "transform: translateX(-" + scrollDistance + "px);";
              
              const arrow = document.getElementsByClassName("arrow")[0];
              arrow.style = "filter: invert(69%) sepia(25%) saturate(0%) hue-rotate(212deg) brightness(84%) contrast(93%); cursor: default;";
  
              const otherArrow = document.getElementsByClassName("arrow")[1];
              otherArrow.style = "filter: none;";
  
              const arrows = document.getElementsByClassName("arrows")[0];
              arrows.style = "display: none;";
          } else {
              if (!mobile) {
                  const arrows = document.getElementsByClassName("arrows")[0];
  
                  arrows.style = "display: flex;";
              }
          }
  
          extraDistance = extra;
      }
  }
  
 


//slides
    let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}
let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  slides[slideIndex-1].style.display = "block";
  setTimeout(showSlides, 2000); // Change image every 2 seconds
}