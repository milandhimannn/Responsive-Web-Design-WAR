// mobile nav

function openNav() {
  document.getElementById("myNav").style.width = "100%";
}

function closeNav() {
  document.getElementById("myNav").style.width = "0%";
}

//preloader

document.addEventListener("DOMContentLoaded", function() {
  // Simulate content loading delay (you can replace this with your actual loading logic)
  setTimeout(function() {
    var preloader = document.querySelector('.preloader');
    preloader.classList.add('fade-out'); // Add fade-out class
    setTimeout(function() {
      preloader.style.display = 'none';
    }, 500); // Adjust the timing of the fade-out effect
    document.querySelector('.content').style.display = 'block';
  }, 3000); // Change the delay time as needed
});



//image opener
function imgWindow() {
  window.open("image") 
}


// back to top

let mybutton = document.getElementById("myBtn");

function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}